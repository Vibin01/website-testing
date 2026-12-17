"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { getSvgPreview, normalizeSvgPath } from "@/lib/svgPreviewManifest";

const loadedSvgCache = new Set<string>();
const failedSvgCache = new Set<string>();

// Coordinate WebP previews ahead of heavy background SVGs on slow connections
const pendingVisibleWebps = new Set<symbol>();
const activeSvgLoads = new Set<symbol>();
const svgUpgradeQueue: Array<{ id: symbol; grant: () => void }> = [];
let queueTimer: number | null = null;

interface NavigatorWithConnection extends Navigator {
  connection?: {
    effectiveType?: string;
    downlink?: number;
    saveData?: boolean;
  };
}

function isSlowConnection(): boolean {
  if (typeof navigator === "undefined") return false;
  const conn = (navigator as NavigatorWithConnection).connection;
  if (!conn) return false;
  if (conn.saveData) return true;
  return (
    conn.effectiveType === "slow-2g" ||
    conn.effectiveType === "2g" ||
    conn.effectiveType === "3g"
  );
}

function scheduleSvgQueuePump() {
  if (typeof window === "undefined") return;
  if (pendingVisibleWebps.size > 0 || svgUpgradeQueue.length === 0) return;

  const slow = isSlowConnection();
  const maxConcurrent = slow ? 1 : Number.POSITIVE_INFINITY;
  if (activeSvgLoads.size >= maxConcurrent) return;
  if (queueTimer !== null) return;

  const delayMs = slow ? 200 : 0;
  queueTimer = window.setTimeout(() => {
    queueTimer = null;
    if (pendingVisibleWebps.size > 0) return;

    const limit = isSlowConnection() ? 1 : Number.POSITIVE_INFINITY;
    while (activeSvgLoads.size < limit && svgUpgradeQueue.length > 0) {
      const next = svgUpgradeQueue.shift();
      if (!next) break;
      activeSvgLoads.add(next.id);
      next.grant();
    }
  }, delayMs);
}

function enqueueSvgUpgrade(id: symbol, grant: () => void) {
  if (activeSvgLoads.has(id) || svgUpgradeQueue.some((item) => item.id === id)) return;
  svgUpgradeQueue.push({ id, grant });
  scheduleSvgQueuePump();
}

function releaseSvgUpgrade(id: symbol) {
  const idx = svgUpgradeQueue.findIndex((item) => item.id === id);
  if (idx !== -1) svgUpgradeQueue.splice(idx, 1);
  if (activeSvgLoads.delete(id)) {
    scheduleSvgQueuePump();
  }
}

export interface ProgressiveSvgImageProps
  extends Omit<React.ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height"> {
  src: string;
  alt: string;
  width?: number | string;
  height?: number | string;
  /** Matches Next.js Image `fill` behavior inside a `relative` positioned container */
  fill?: boolean;
  /** Accepted for drop-in compatibility with next/image */
  sizes?: string;
  /** Marks above-the-fold priority images for eager loading & high fetch priority */
  priority?: boolean;
  /** Optional wrapper classes for the positioning container */
  wrapperClassName?: string;
  objectFit?: React.CSSProperties["objectFit"];
  objectPosition?: React.CSSProperties["objectPosition"];
  onSvgLoaded?: () => void;
  onSvgError?: () => void;
}

const MARGIN_TOKEN_RE = /^(?:[a-z0-9:-]+:)*-?(?:m|mt|mb|ml|mr|mx|my|ms|me)-.+$/;

function splitClassTokens(className?: string): {
  marginClasses: string;
  imgClasses: string;
  wrapperLayoutHints: string;
} {
  if (!className) {
    return { marginClasses: "", imgClasses: "", wrapperLayoutHints: "" };
  }
  const tokens = className.split(/\s+/).filter(Boolean);
  const margins: string[] = [];
  const rest: string[] = [];
  const hints: string[] = [];

  for (const token of tokens) {
    if (MARGIN_TOKEN_RE.test(token)) {
      margins.push(token);
      continue;
    }
    rest.push(token);
    if (token === "w-full" || token.endsWith(":w-full")) {
      hints.push(token);
    } else if (token === "h-full" || token.endsWith(":h-full")) {
      hints.push(token);
    } else if (token === "shrink-0" || token === "flex-shrink-0") {
      hints.push(token);
    }
  }

  return {
    marginClasses: margins.join(" "),
    imgClasses: rest.join(" "),
    wrapperLayoutHints: hints.join(" "),
  };
}

function joinClasses(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(" ");
}

function getPrefersReducedMotion(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return false;
  }
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

interface InnerProps extends Omit<ProgressiveSvgImageProps, "src"> {
  normalizedSrc: string;
  previewSrc: string;
  intrinsicWidth: number;
  intrinsicHeight: number;
}

function ProgressiveSvgInner({
  normalizedSrc,
  previewSrc,
  intrinsicWidth,
  intrinsicHeight,
  alt,
  width,
  height,
  fill = false,
  sizes: _sizes,
  priority = false,
  loading,
  decoding = "async",
  className,
  wrapperClassName,
  objectFit,
  objectPosition,
  style,
  onSvgLoaded,
  onSvgError,
  ...rest
}: InnerProps) {
  const containerRef = useRef<HTMLSpanElement | null>(null);
  const webpRef = useRef<HTMLImageElement | null>(null);
  const svgRef = useRef<HTMLImageElement | null>(null);
  const finalizedRef = useRef(false);
  const instanceIdRef = useRef<symbol | null>(null);
  if (instanceIdRef.current === null) {
    instanceIdRef.current = Symbol("ProgressiveSvg");
  }
  const instanceId = instanceIdRef.current;

  const isEager = priority || loading === "eager";
  const effectiveLoading: "eager" | "lazy" = isEager ? "eager" : "lazy";

  const [alreadyCachedInSession] = useState<boolean>(() =>
    loadedSvgCache.has(normalizedSrc)
  );
  const [alreadyFailedInSession] = useState<boolean>(() =>
    failedSvgCache.has(normalizedSrc)
  );

  const [inView, setInView] = useState<boolean>(() => isEager || alreadyCachedInSession);
  const [isCurrentlyVisible, setIsCurrentlyVisible] = useState<boolean>(
    () => isEager || alreadyCachedInSession
  );
  const [webpSettled, setWebpSettled] = useState<boolean>(() => alreadyCachedInSession);
  const [webpError, setWebpError] = useState<boolean>(false);
  const [svgSlotGranted, setSvgSlotGranted] = useState<boolean>(() => alreadyCachedInSession);
  const [svgReady, setSvgReady] = useState<boolean>(() => alreadyCachedInSession);
  const [svgError, setSvgError] = useState<boolean>(() => alreadyFailedInSession);
  const [previewRemoved, setPreviewRemoved] = useState<boolean>(() => alreadyCachedInSession);
  const [reducedMotion, setReducedMotion] = useState<boolean>(false);

  useEffect(() => {
    setReducedMotion(getPrefersReducedMotion());
  }, []);

  // Observe container visibility so below-the-fold full SVGs wait until needed
  // and currently visible WebPs are never starved by off-screen lazy fetches
  useEffect(() => {
    if (inView && webpSettled) return;
    const node = containerRef.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setInView(true);
      setIsCurrentlyVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const visible = entry.isIntersecting || entry.intersectionRatio > 0;
          setIsCurrentlyVisible(visible);
          if (visible) {
            setInView(true);
          }
        }
      },
      { rootMargin: "250px 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [inView, webpSettled]);

  // Handle cached WebP already completed before React hydration/listener attach
  useEffect(() => {
    if (webpSettled || previewRemoved) return;
    const el = webpRef.current;
    if (!el || !el.complete) return;
    if (el.naturalWidth > 0) {
      setWebpSettled(true);
    } else {
      setWebpError(true);
      setWebpSettled(true);
    }
  }, [webpSettled, previewRemoved]);

  const markSvgReady = useCallback(() => {
    if (finalizedRef.current) return;
    finalizedRef.current = true;
    loadedSvgCache.add(normalizedSrc);
    releaseSvgUpgrade(instanceId);
    setSvgReady(true);
    onSvgLoaded?.();
  }, [normalizedSrc, instanceId, onSvgLoaded]);

  // Register while this currently-visible WebP preview is downloading so heavy SVGs wait
  useEffect(() => {
    const rect = containerRef.current?.getBoundingClientRect();
    const hasLayoutBox = Boolean(rect && rect.width > 0 && rect.height > 0);
    const waitingForWebp =
      hasLayoutBox &&
      (isCurrentlyVisible || isEager) &&
      !webpSettled &&
      !webpError &&
      !previewRemoved;
    if (waitingForWebp) {
      pendingVisibleWebps.add(instanceId);
      const releaseTimer = window.setTimeout(() => {
        if (pendingVisibleWebps.delete(instanceId)) {
          scheduleSvgQueuePump();
        }
      }, 6000);
      return () => {
        window.clearTimeout(releaseTimer);
        if (pendingVisibleWebps.delete(instanceId)) {
          scheduleSvgQueuePump();
        }
      };
    } else if (pendingVisibleWebps.delete(instanceId)) {
      scheduleSvgQueuePump();
    }
  }, [isCurrentlyVisible, isEager, webpSettled, webpError, previewRemoved, instanceId]);

  // Queue background SVG fetch once WebP is settled & no other visible WebPs are pending
  useEffect(() => {
    if (svgError || svgReady || alreadyCachedInSession) {
      releaseSvgUpgrade(instanceId);
      return;
    }
    if (webpError) {
      setSvgSlotGranted(true);
      return;
    }
    if (inView && webpSettled && !svgSlotGranted) {
      enqueueSvgUpgrade(instanceId, () => setSvgSlotGranted(true));
    }
  }, [inView, webpSettled, webpError, svgError, svgReady, alreadyCachedInSession, svgSlotGranted, instanceId]);

  // Ensure unmount releases any held queue slot
  useEffect(() => {
    return () => {
      releaseSvgUpgrade(instanceId);
    };
  }, [instanceId]);

  const decodeAndRevealSvg = useCallback(
    async (imgEl: HTMLImageElement) => {
      if (finalizedRef.current) return;
      try {
        if (typeof imgEl.decode === "function") {
          await imgEl.decode();
        }
      } catch {
        // Some browsers may throw on decode() for certain SVGs even after load;
        // fallback cleanly if image has valid dimensions.
      }
      if (imgEl.naturalWidth > 0 || imgEl.complete) {
        markSvgReady();
      }
    },
    [markSvgReady]
  );

  const canLoadSvg =
    !svgError &&
    (alreadyCachedInSession || webpError || (inView && webpSettled && svgSlotGranted));

  // Handle cached SVG already complete right after mounting the <img>
  useEffect(() => {
    if (!canLoadSvg || svgReady || svgError) return;
    const el = svgRef.current;
    if (!el || !el.complete) return;
    if (el.naturalWidth > 0) {
      void decodeAndRevealSvg(el);
    } else {
      failedSvgCache.add(normalizedSrc);
      releaseSvgUpgrade(instanceId);
      setSvgError(true);
      onSvgError?.();
    }
  }, [canLoadSvg, svgReady, svgError, decodeAndRevealSvg, normalizedSrc, instanceId, onSvgError]);

  // Remove WebP preview cleanly once the SVG fade transition has completed
  useEffect(() => {
    if (!svgReady || previewRemoved) return;
    if (reducedMotion || alreadyCachedInSession) {
      setPreviewRemoved(true);
      return;
    }
    const timer = window.setTimeout(() => {
      setPreviewRemoved(true);
    }, 340);
    return () => window.clearTimeout(timer);
  }, [svgReady, previewRemoved, reducedMotion, alreadyCachedInSession]);

  const { marginClasses, imgClasses, wrapperLayoutHints } = useMemo(
    () => splitClassTokens(className),
    [className]
  );

  const mergedStyle: React.CSSProperties | undefined = useMemo(() => {
    if (!objectFit && !objectPosition && !style) return undefined;
    return {
      ...(objectFit ? { objectFit } : {}),
      ...(objectPosition ? { objectPosition } : {}),
      ...style,
    };
  }, [objectFit, objectPosition, style]);

  const resolvedWidth = fill ? undefined : width ?? intrinsicWidth;
  const resolvedHeight = fill ? undefined : height ?? intrinsicHeight;

  const showWebp = !previewRemoved && !webpError;
  const isSvgInNormalFlow = !showWebp || svgError;

  const wrapperCls = fill
    ? joinClasses("absolute inset-0 block overflow-hidden", marginClasses, wrapperClassName)
    : joinClasses(
        "relative inline-block max-w-full align-middle",
        wrapperLayoutHints,
        marginClasses,
        wrapperClassName
      );

  const baseImgCls = fill
    ? joinClasses("absolute inset-0 h-full w-full", imgClasses)
    : imgClasses;

  const overlayImgCls = fill
    ? joinClasses("absolute inset-0 h-full w-full", imgClasses)
    : joinClasses("absolute inset-0 h-full w-full", imgClasses);

  const overlayStyle: React.CSSProperties = useMemo(
    () => ({
      ...(mergedStyle ?? {}),
      position: "absolute",
      top: 0,
      right: 0,
      bottom: 0,
      left: 0,
      width: "100%",
      height: "100%",
    }),
    [mergedStyle]
  );

  return (
    <span ref={containerRef} className={wrapperCls}>
      {showWebp && (
        <img
          ref={webpRef}
          src={previewSrc}
          alt={alt}
          width={resolvedWidth}
          height={resolvedHeight}
          loading={effectiveLoading}
          decoding={decoding}
          fetchPriority={priority ? "high" : undefined}
          className={baseImgCls}
          style={mergedStyle}
          onLoad={() => setWebpSettled(true)}
          onError={() => {
            setWebpError(true);
            setWebpSettled(true);
          }}
          {...rest}
        />
      )}

      {canLoadSvg && !svgError && (
        <img
          ref={svgRef}
          src={normalizedSrc}
          alt={showWebp ? "" : alt}
          aria-hidden={showWebp ? true : undefined}
          width={resolvedWidth}
          height={resolvedHeight}
          loading={effectiveLoading}
          decoding="async"
          fetchPriority={priority && webpError ? "high" : undefined}
          className={joinClasses(
            isSvgInNormalFlow ? baseImgCls : overlayImgCls,
            !isSvgInNormalFlow && "pointer-events-none",
            reducedMotion || alreadyCachedInSession
              ? "transition-none"
              : "transition-opacity duration-300 ease-out",
            svgReady ? "opacity-100" : "opacity-0"
          )}
          style={isSvgInNormalFlow ? mergedStyle : overlayStyle}
          onLoad={(e) => {
            void decodeAndRevealSvg(e.currentTarget);
          }}
          onError={() => {
            failedSvgCache.add(normalizedSrc);
            releaseSvgUpgrade(instanceId);
            setSvgError(true);
            onSvgError?.();
          }}
          onTransitionEnd={(e) => {
            if (e.propertyName === "opacity" && svgReady && !previewRemoved) {
              setPreviewRemoved(true);
            }
          }}
          {...(showWebp ? {} : rest)}
        />
      )}
    </span>
  );
}

/**
 * Progressive WebP -> SVG image component.
 * Displays an optimized WebP preview first, loads and decodes the original SVG in
 * the background when needed, smoothly fades to SVG, and falls back safely to WebP
 * if the SVG fails to load. Non-manifest assets render cleanly as standard <img>.
 */
export function ProgressiveSvgImage({
  src,
  alt,
  width,
  height,
  fill = false,
  sizes: _sizes,
  priority = false,
  loading,
  decoding = "async",
  className,
  wrapperClassName: _wrapperClassName,
  objectFit,
  objectPosition,
  style,
  onSvgLoaded: _onSvgLoaded,
  onSvgError: _onSvgError,
  ...rest
}: ProgressiveSvgImageProps) {
  const normalizedSrc = normalizeSvgPath(src);
  const preview = getSvgPreview(normalizedSrc);

  if (!preview) {
    const mergedStyle: React.CSSProperties | undefined =
      objectFit || objectPosition || style
        ? {
            ...(objectFit ? { objectFit } : {}),
            ...(objectPosition ? { objectPosition } : {}),
            ...style,
          }
        : undefined;

    return (
      <img
        src={normalizedSrc}
        alt={alt}
        width={fill ? undefined : width}
        height={fill ? undefined : height}
        loading={priority ? "eager" : loading}
        decoding={decoding}
        fetchPriority={priority ? "high" : undefined}
        className={
          fill ? joinClasses("absolute inset-0 h-full w-full", className) : className
        }
        style={mergedStyle}
        {...rest}
      />
    );
  }

  return (
    <ProgressiveSvgInner
      key={normalizedSrc}
      normalizedSrc={normalizedSrc}
      previewSrc={preview.previewSrc}
      intrinsicWidth={preview.width}
      intrinsicHeight={preview.height}
      alt={alt}
      width={width}
      height={height}
      fill={fill}
      priority={priority}
      loading={loading}
      decoding={decoding}
      className={className}
      wrapperClassName={_wrapperClassName}
      objectFit={objectFit}
      objectPosition={objectPosition}
      style={style}
      onSvgLoaded={_onSvgLoaded}
      onSvgError={_onSvgError}
      {...rest}
    />
  );
}

export default ProgressiveSvgImage;
