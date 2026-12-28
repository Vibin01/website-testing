"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Calendar, Minus, Plus, Video, FileCheck2 } from "lucide-react";
import Image from "next/image";

export type ActiveTab = "interview" | "offer";
export type ActiveTier = "tier1" | "tier2" | "tier3";

interface AlignmentIntentCalculatorProps {
  onClose?: () => void;
  defaultTab?: ActiveTab;
  defaultTier?: ActiveTier;
}

interface TierConfig {
  id: ActiveTier;
  label: string;
  tier: string;
  plan: string;
  percent: number;
}

const TIERS: TierConfig[] = [
  { id: "tier1", label: "Tier 1 - Free", tier: "Tier 1", plan: "Free", percent: 10 },
  { id: "tier2", label: "Tier 2 - Standard", tier: "Tier 2", plan: "Standard", percent: 20 },
  { id: "tier3", label: "Tier 3 - Premium", tier: "Tier 3", plan: "Premium", percent: 40 },
];

const TAB_CONFIG: Record<
  ActiveTab,
  {
    label: string;
    min: number;
    max: number;
    defaultValue: number;
    presets: readonly number[];
    presetSuffix: string;
    unitSingular: string;
    unitPlural: string;
    visibilitySuffix: string;
    helperText: string;
    startMilestone: string;
    endMilestone: string;
    getCompareSubtitle: (val: number) => string;
    getStartSub: (val: number) => string;
    getEndSub: (val: number) => string;
  }
> = {
  interview: {
    label: "Interview",
    min: 1,
    max: 30,
    defaultValue: 1,
    presets: [1, 3, 7, 15, 30],
    presetSuffix: "d",
    unitSingular: "Day",
    unitPlural: "Days",
    visibilitySuffix: "before the scheduled interview",
    helperText:
      "Adjust the days between interview notification and the scheduled interview.",
    startMilestone: "Interview Notification",
    endMilestone: "Scheduled Interview",
    getCompareSubtitle: (days) =>
      `Based on a ${days}-day interview timeline.`,
    getStartSub: () => "Day 0",
    getEndSub: (days) => `Day ${days}`,
  },
  offer: {
    label: "Offer",
    min: 1,
    max: 90,
    defaultValue: 1,
    presets: [1, 15, 30, 60, 90],
    presetSuffix: "d",
    unitSingular: "Day",
    unitPlural: "Days",
    visibilitySuffix: "before the joining date",
    helperText:
      "Adjust the days between offer notification and the scheduled joining date.",
    startMilestone: "Offer Notification",
    endMilestone: "Scheduled Joining",
    getCompareSubtitle: (days) =>
      `Based on a ${days}-day offer timeline.`,
    getStartSub: () => "Day 0",
    getEndSub: (days) => `Day ${days}`,
  },
};

interface DurationPart {
  value: number | string;
  unit: string;
}

function getDurationParts(totalMinutes: number): DurationPart[] {
  const safeMinutes = Math.max(0, Math.round(totalMinutes));
  const days = Math.floor(safeMinutes / 1440);
  const remainingAfterDays = safeMinutes % 1440;
  const hours = Math.floor(remainingAfterDays / 60);
  const mins = remainingAfterDays % 60;

  const parts: DurationPart[] = [];
  if (days > 0) parts.push({ value: days, unit: "d" });
  if (hours > 0 || (days > 0 && mins > 0)) parts.push({ value: hours, unit: "h" });
  if (mins > 0 || parts.length === 0) parts.push({ value: mins, unit: "m" });
  return parts;
}

function getInterventionDisplay(
  durationDays: number,
  tier: TierConfig
): { parts: DurationPart[]; inlineText: string } {
  const totalMinutes = Math.round((durationDays * 24 * 60 * tier.percent) / 100);
  const parts = getDurationParts(totalMinutes);
  return {
    parts,
    inlineText: parts.map((p) => `${p.value}${p.unit}`).join(" "),
  };
}

function getTimelineTicks(durationDays: number): string[] {
  if (durationDays <= 2) {
    const totalHours = durationDays * 24;
    return [0, 0.25, 0.5, 0.75, 1].map((fraction) => `${Math.round(totalHours * fraction)}h`);
  }

  return [0, 0.25, 0.5, 0.75, 1].map((fraction) => {
    const val = Number((durationDays * fraction).toFixed(1));
    return `${val}d`;
  });
}

function clampDuration(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, Math.round(value)));
}

export default function AlignmentIntentCalculator({
  defaultTab = "interview",
  defaultTier = "tier1",
}: AlignmentIntentCalculatorProps) {
  const [activeTab, setActiveTab] = useState<ActiveTab>(defaultTab);
  const [activeTier, setActiveTier] = useState<ActiveTier>(defaultTier);
  const [tabDurations, setTabDurations] = useState<Record<ActiveTab, number>>({
    interview: TAB_CONFIG.interview.defaultValue,
    offer: TAB_CONFIG.offer.defaultValue,
  });
  const [durationInput, setDurationInput] = useState<string>(
    String(TAB_CONFIG[defaultTab].defaultValue)
  );

  const tabCfg = TAB_CONFIG[activeTab];
  const durationValue = tabDurations[activeTab];
  const activeTierConfig = TIERS.find((t) => t.id === activeTier) ?? TIERS[0];

  // Preserve exact tier percentage logic (10% / 20% / 40%) identically for Interview (1-30d) & Offer (1-90d)
  const activeDisplay = getInterventionDisplay(durationValue, activeTierConfig);
  const activeDurationParts = activeDisplay.parts;
  const activeDurationText = activeDisplay.inlineText;
  const timelineTicks = getTimelineTicks(durationValue);
  const sliderPercent =
    ((durationValue - tabCfg.min) / (tabCfg.max - tabCfg.min)) * 100;

  const updateDuration = (nextVal: number) => {
    const clamped = clampDuration(nextVal, tabCfg.min, tabCfg.max);
    setTabDurations((prev) => ({ ...prev, [activeTab]: clamped }));
    setDurationInput(String(clamped));
  };

  const handleTabSwitch = (nextTab: ActiveTab) => {
    setActiveTab(nextTab);
    setDurationInput(String(tabDurations[nextTab]));
  };

  const handleInputChange = (raw: string) => {
    setDurationInput(raw);
    const parsed = Number(raw);
    if (!Number.isNaN(parsed) && parsed >= tabCfg.min && parsed <= tabCfg.max) {
      const rounded = Math.round(parsed);
      setTabDurations((prev) => ({ ...prev, [activeTab]: rounded }));
    }
  };

  const handleInputBlur = () => {
    const parsed = Number(durationInput);
    if (Number.isNaN(parsed) || durationInput.trim() === "") {
      setDurationInput(String(durationValue));
      return;
    }
    updateDuration(parsed);
  };

  return (
    <div className="relative w-full">
      {/* Section Header */}
      <div className="text-center flex flex-col items-center justify-center mx-auto mb-lg">
        <p className="text-xl font-bold tracking-wider text-primary uppercase">
          Intervention Time Calculator
        </p>
        <h2 className="text-h2 font-extrabold mt-1">
          Turn Earlier Visibility into{" "}
          <span className="text-primary">Intervention Time.</span>
        </h2>
        <p className="text-base font-medium mt-2 w-full md:w-[70%]">
          Estimate how early alignment signals may emerge before an outcome—and
          how much intervention time that earlier visibility may create.
        </p>

        {/* Tier Selector Tabs */}
        <div className="mt-lg w-full md:w-[60%] lg:w-[40%] border-b border-[#DCE6F5]">
          <div className="flex">
            {TIERS.map((tier) => {
              const isActive = activeTier === tier.id;
              return (
                <button
                  key={tier.id}
                  type="button"
                  onClick={() => setActiveTier(tier.id)}
                  className={`relative flex-1 pb-xs text-center text-xl md:text-base font-bold transition-all cursor-pointer -mb-px ${isActive
                    ? "text-[#0668E1] border-b-2 border-[#0668E1]"
                    : "text-[#1B1C17] hover:text-[#0668E1] border-b-2 border-transparent"
                    }`}
                >
                  <span className="block md:inline">{tier.tier}</span>
                  <span className="hidden md:inline"> - </span>
                  <span className="block md:inline">{tier.plan}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main 2-Column Interactive Layout */}
      <div className="flex flex-col-reverse md:grid md:grid-cols-[1.6fr_1fr] gap-sm items-stretch">
        {/* LEFT COLUMN */}
        <div className="flex flex-col gap-sm">
          {/* Card 1: Potential Intervention Time */}
          <div className="rounded-md border border-[#DCE6F5] bg-white p-md shadow-mobile-medium md:shadow-web-medium flex flex-col justify-between gap-md">
            <div>
              <div className="flex items-center justify-between gap-sm border-b border-[#D3E6FF] pb-xs">
                <h3 className="text-base font-bold text-[#1B1C17]">
                  Potential Intervention Time
                </h3>
                <span className="text-xl font-semibold text-[#0668E1] whitespace-nowrap">
                  {activeTierConfig.plan} &middot; {activeTierConfig.percent}%
                </span>
              </div>

              {/* Hero Time Readout */}
              <motion.div
                key={`metric-${activeTab}-${activeDurationText}`}
                initial={{ opacity: 0.75, y: 2 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
                className="mt-xs flex items-baseline gap-2 text-[#0668E1]"
              >
                {activeDurationParts.map((part, idx) => (
                  <span key={`${part.unit}-${idx}`} className="inline-flex items-baseline">
                    <span className="text-h2 font-extrabold leading-none tracking-tight exo-2">
                      {part.value}
                    </span>
                    <span
                      className={`text-h5 font-bold ${part.unit.length > 1 ? "ml-1.5" : "ml-0.5"
                        }`}
                    >
                      {part.unit}
                    </span>
                  </span>
                ))}
              </motion.div>

              <p className="mt-1 text-xl font-medium text-[#2C2C2C]">
                Potential earlier visibility {tabCfg.visibilitySuffix}.
              </p>
            </div>

            {/* Dynamic Visual Timeline */}
            <div className="">
              {/* Earlier Window Callout Label */}
              <div className="relative h-md mb-xs">
                <div
                  className="absolute top-0 whitespace-nowrap text-lg sm:text-xl font-bold text-[#0668E1] transition-all duration-300"
                  style={
                    activeTierConfig.percent <= 25
                      ? { right: 0 }
                      : {
                        left: `${100 - activeTierConfig.percent}%`,
                        transform: "translateX(-50%)",
                      }
                  }
                >
                  {activeDurationText} earlier
                </div>
              </div>

              {/* Progress Bar */}
              <div className="relative h-4 sm:h-sm w-full rounded-[clamp(4px,calc(6/1920*100vw),6px)] bg-[#E8F1FD]">
                <div
                  className="absolute right-0 top-0 bottom-0 rounded-r-[clamp(4px,calc(6/1920*100vw),6px)] bg-[#1677FF] transition-all duration-300"
                  style={{ width: `${activeTierConfig.percent}%` }}
                />
                {/* Boundary Tick Indicator */}
                <div
                  className="absolute -top-1.5 bottom-0 w-[3px] rounded-full bg-[#0668E1] transition-all duration-300"
                  style={{ left: `calc(${100 - activeTierConfig.percent}% - 1.5px)` }}
                />
              </div>

              {/* Scale Ticks */}
              <div className="mt-xs flex items-center justify-between text-lg font-medium text-[#64748B]">
                {timelineTicks.map((tick, idx) => (
                  <span key={`${tick}-${idx}`}>{tick}</span>
                ))}
              </div>

              {/* Start / End Milestones */}
              <div className="mt-sm flex items-start justify-between">
                <div>
                  <p className="text-xl font-bold text-[#1B1C17]">
                    {tabCfg.startMilestone}
                  </p>
                  <p className="text-lg font-medium text-[#727272]">
                    {tabCfg.getStartSub(durationValue)}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-xl font-bold text-[#1B1C17]">
                    {tabCfg.endMilestone}
                  </p>
                  <p className="text-lg font-medium text-[#727272]">
                    {tabCfg.getEndSub(durationValue)}
                  </p>
                </div>
              </div>

              {/* Legend */}
              <div className="mt-xs flex items-center gap-xs">
                <span className="size-sm rounded-[clamp(3px,calc(4/1920*100vw),4px)] bg-[#1677FF] shrink-0" />
                <span className="text-lg font-medium text-[#727272]">
                  Potential intervention window
                </span>
              </div>
            </div>
          </div>

          {/* Card 2: Compare Intervention Windows */}
          <div className="rounded-md border border-[#DCE6F5] bg-white p-md shadow-mobile-medium md:shadow-web-medium flex flex-col justify-between gap-xs flex-1">
            <div className="">
              <h3 className="text-base font-bold text-[#1B1C17] border-[#D3E6FF] border-b pb-xs">
                Compare Intervention Windows
              </h3>
              <p className="mt-xs text-xl font-medium text-[#2C2C2C]">
                {tabCfg.getCompareSubtitle(durationValue)}
              </p>
            </div>

            <div className="space-y-sm">
              {TIERS.map((tier) => {
                const tierTimeText = getInterventionDisplay(
                  durationValue,
                  tier
                ).inlineText;
                const isSelected = tier.id === activeTier;

                return (
                  <button
                    key={tier.id}
                    type="button"
                    onClick={() => setActiveTier(tier.id)}
                    className="w-full text-left group cursor-pointer focus:outline-none"
                  >
                    <div className="flex items-center justify-between text-xl mb-1.5">
                      <span
                        className={`transition-colors ${isSelected
                          ? "font-bold text-[#0668E1]"
                          : "font-medium text-[#1B1C17] group-hover:text-[#0668E1]"
                          }`}
                      >
                        {tier.plan} &middot; {tier.percent}%
                      </span>
                      <span className="font-bold text-[#1B1C17]">
                        {tierTimeText}
                      </span>
                    </div>
                    <div className="relative h-2.5 w-full rounded-full bg-[#E8F1FD] overflow-hidden">
                      <div
                        className={`absolute right-0 top-0 bottom-0 rounded-full transition-all duration-300 ${isSelected ? "bg-[#0668E1]" : "bg-[#0668E199]"
                          }`}
                        style={{ width: `${tier.percent}%` }}
                      />
                    </div>
                  </button>
                );
              })}
            </div>

            <p className="text-lg font-medium text-[#727272]">
              Compare the potential time available to intervene across all three tiers.
            </p>
          </div>
        </div>

        {/* RIGHT COLUMN: Configure Hiring Timeline */}
        <div className="rounded-md border border-[#DCE6F5] bg-white p-md shadow-mobile-medium md:shadow-web-medium flex flex-col justify-between gap-md">
          <div className="space-y-md">
            <h3 className="text-base font-bold text-[#1B1C17]">
              Configure Hiring Timeline
            </h3>

            {/* Segmented Switch */}
            <div className="grid grid-cols-2 rounded-sm border border-[#E5E7EB] p-1 bg-white">
              {(["interview", "offer"] as const).map((tab) => {
                const isActive = activeTab === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => handleTabSwitch(tab)}
                    className={`py-2.5 rounded-[clamp(6px,calc(8/1920*100vw),8px)] text-xl transition-all cursor-pointer ${isActive
                      ? "bg-[#0668E1] text-white font-bold shadow-xs"
                      : "text-[#1B1C17] hover:text-[#0668E1] font-semibold"
                      }`}
                  >
                    {TAB_CONFIG[tab].label}
                  </button>
                );
              })}
            </div>

            <p className="text-xl font-medium text-[#2C2C2C] leading-relaxed">
              {tabCfg.helperText}
            </p>

            {/* Stepper Control */}
            <div>
              <label
                htmlFor="timeline-duration-input"
                className="block text-xl font-bold text-[#1B1C17] mb-xs"
              >
                Hiring Timeline Duration
              </label>
              <div className="flex items-stretch rounded-sm border border-[#DCE6F5] bg-white overflow-hidden h-14 sm:h-18">
                <button
                  type="button"
                  aria-label="Decrease timeline duration"
                  disabled={durationValue <= tabCfg.min}
                  onClick={() => updateDuration(durationValue - 1)}
                  className="w-12 sm:w-14 flex items-center justify-center bg-[#EEF5FF] hover:bg-[#DFECFF] disabled:opacity-45 text-[#0668E1] border-r border-[#DCE6F5] transition-colors cursor-pointer disabled:cursor-not-allowed shrink-0"
                >
                  <Minus className="size-4 sm:size-5" />
                </button>
                <input
                  id="timeline-duration-input"
                  type="number"
                  min={tabCfg.min}
                  max={tabCfg.max}
                  value={durationInput}
                  onChange={(e) => handleInputChange(e.target.value)}
                  onBlur={handleInputBlur}
                  className="w-full text-center py-xs text-h4 font-extrabold text-[#0668E1] bg-transparent outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                />
                <button
                  type="button"
                  aria-label="Increase timeline duration"
                  disabled={durationValue >= tabCfg.max}
                  onClick={() => updateDuration(durationValue + 1)}
                  className="w-12 sm:w-14 flex items-center justify-center bg-[#EEF5FF] hover:bg-[#DFECFF] disabled:opacity-45 text-[#0668E1] border-l border-[#DCE6F5] transition-colors cursor-pointer disabled:cursor-not-allowed shrink-0"
                >
                  <Plus className="size-4 sm:size-5" />
                </button>
              </div>
              <p className="mt-1.5 text-center text-lg font-medium text-[#64748B]">
                {tabCfg.unitPlural}
              </p>
            </div>

            {/* Range Slider */}
            <div>
              <div className="relative flex items-center w-full h-lg mt-1">
                <div
                  className="absolute inset-x-0 h-2 rounded-full pointer-events-none"
                  style={{
                    background:
                      durationValue <= tabCfg.min
                        ? "#E2E8F0"
                        : durationValue >= tabCfg.max
                          ? "#0668E1"
                          : `linear-gradient(to right, #0668E1 calc((100% - 20px) * (${sliderPercent} / 100) + 10px), #E2E8F0 calc((100% - 20px) * (${sliderPercent} / 100) + 10px))`,
                  }}
                />
                <input
                  type="range"
                  aria-label="Hiring timeline duration slider"
                  min={tabCfg.min}
                  max={tabCfg.max}
                  step={1}
                  value={durationValue}
                  onChange={(e) => updateDuration(Number(e.target.value))}
                  className="relative z-10 w-full h-6 m-0 p-0 bg-transparent appearance-none cursor-pointer outline-none
                    [&::-webkit-slider-runnable-track]:bg-transparent [&::-webkit-slider-runnable-track]:h-2 [&::-webkit-slider-runnable-track]:w-full
                    [&::-moz-range-track]:bg-transparent [&::-moz-range-track]:h-2 [&::-moz-range-track]:w-full
                    [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:-mt-1.5 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-[#0668E1] [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-white [&::-webkit-slider-thumb]:shadow-md [&::-webkit-slider-thumb]:cursor-pointer
                    [&::-moz-range-thumb]:w-5 [&::-moz-range-thumb]:h-5 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-[#0668E1] [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-white [&::-moz-range-thumb]:shadow-md [&::-moz-range-thumb]:cursor-pointer"
                />
              </div>
              <div className="flex items-center justify-between text-lg font-medium text-[#64748B] mt-1">
                <span>
                  {tabCfg.min} {tabCfg.unitSingular}
                </span>
                <span>
                  {tabCfg.max} {tabCfg.unitPlural}
                </span>
              </div>
            </div>

            {/* Quick Presets */}
            <div className="flex gap-xs mt-1">
              {tabCfg.presets.map((preset) => {
                const isSelected = durationValue === preset;
                return (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => updateDuration(preset)}
                    className={`size-iconsize-md rounded-[clamp(6px,calc(8/1920*100vw),8px)] border text-lg font-semibold transition-all cursor-pointer ${isSelected
                      ? "border-[#0668E1] bg-[#EEF5FF] text-[#0668E1]"
                      : "border-[#C1C1C1] bg-white text-[#C1C1C1] hover:border-[#9EC5FF] hover:text-[#0668E1]"
                      }`}
                  >
                    {preset}
                    {tabCfg.presetSuffix}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Dynamic Milestone Dates Summary */}
          <div className="space-y-sm pt-xs">
            <div className="flex items-center gap-sm">
              {activeTab === "interview" ? (
                <Image src={"/icons/video-icon.svg"} alt={"video-icon"} className="size-iconsize-md scale-95" width={100} height={100} />

              ) : (<Image src={"/icons/offer-icon.svg"} alt={"offer-icon"} className="size-iconsize-md scale-95" width={100} height={100} />

              )}
              <div>
                <p className="text-xl font-bold text-[#1B1C17] leading-tight">
                  {tabCfg.startMilestone}
                </p>
                <p className="text-lg font-medium text-[#727272] mt-1">
                  {tabCfg.getStartSub(durationValue)}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-sm">

              <Image src={"/icons/calender-icon.svg"} alt={"calender-icon"} className="size-iconsize-md scale-95" width={100} height={100} />
              <div>
                <p className="text-xl font-bold text-[#1B1C17] leading-tight">
                  {tabCfg.endMilestone}
                </p>
                <p className="text-lg font-medium text-[#727272] mt-1">
                  {tabCfg.getEndSub(durationValue)}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
