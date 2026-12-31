"use client";

import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import { CheckCircle2, ChevronDown, Loader2, Mail } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";

type QuoteDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  defaultTier?: string;
  heading?: string;
};

export default function QuoteDialogModal({
  open,
  onOpenChange,
  defaultTier = "2",
  heading = "Discuss Employer Alignment Plans",
}: QuoteDialogProps) {
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    phone: "",
    email: "",
    tier: defaultTier,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (open) {
      setFormData((prev) => ({ ...prev, tier: defaultTier }));
      setSubmitted(false);
      setSubmitError(null);
      setErrors({});
    }
  }, [open, defaultTier]);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const validate = () => {
    const next: Record<string, string> = {};
    if (!formData.name.trim()) next.name = "Name is required";
    if (!formData.company.trim()) next.company = "Company name is required";
    if (!formData.phone.trim()) next.phone = "Phone number is required";
    if (!formData.email.trim()) next.email = "Business email is required";
    else if (!/\S+@\S+\.\S+/.test(formData.email))
      next.email = "Enter a valid email address";
    if (!formData.tier) next.tier = "Please select a plan level";
    return next;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setLoading(true);
    setSubmitError(null);
    try {
      const response = await fetch("/api/sending-mail-request-quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSubmitted(true);
      } else {
        setSubmitError(
          "Unable to send right now. Please email hello@connectec.app directly."
        );
      }
    } catch {
      setSubmitError(
        "Unable to send right now. Please email hello@connectec.app directly."
      );
    } finally {
      setLoading(false);
    }
  };

  const mailSubject =
    formData.tier === "3"
      ? "Connect EC Alignment Pricing"
      : formData.tier === "2"
        ? "Connect EC Diagnosis Pricing"
        : "Connect EC Employer Plans";

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[92vh] w-full max-w-[92vw] overflow-y-auto rounded-lg border border-[#B2D0F6] bg-white p-5 text-[#1B1C17] scrollbar-hidden sm:max-w-[580px] sm:p-6">
        <DialogTitle className="sr-only">{heading}</DialogTitle>
        <DialogDescription className="sr-only">
          Share your organization details for custom pricing and rollout
          guidance on Connect EC Diagnosis or Alignment plans.
        </DialogDescription>

        {submitted ? (
          <div className="py-6 text-center">
            <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-[#EEF6FF] text-[#0668E1]">
              <CheckCircle2 className="size-9" aria-hidden="true" />
            </div>
            <h2 className="exo-2 mt-4 text-h4 font-extrabold text-[#0668E1]">
              Request Received
            </h2>
            <p className="mt-2 text-xl font-medium leading-relaxed text-[#525252]">
              Thank you for sharing your hiring requirements. Our team will
              reach out shortly with commercial details for your selected plan.
            </p>
            <button
              type="button"
              onClick={() => onOpenChange(false)}
              className="mt-6 inline-flex min-h-btn-h cursor-pointer items-center justify-center rounded-[clamp(6px,calc(8/1920*100vw),8px)] bg-[#0668E1] px-6 py-2 text-lg font-bold text-white hover:bg-[#0668E1]"
            >
              Done
            </button>
          </div>
        ) : (
          <>
            <div className="rounded-md bg-[#0668E1] p-5 text-white">
              <span className="block text-sm font-bold uppercase tracking-widest text-[#DEEDFF]">
                Connect EC® · Employer Plans
              </span>
              <h2 className="exo-2 mt-1.5 text-h4 font-extrabold text-white">
                {heading}
              </h2>
              <p className="mt-1.5 text-lg font-medium leading-relaxed text-[#EEF6FF]">
                Share your organization details for custom pricing and rollout
                guidance on Diagnosis or Alignment.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="mt-4 flex flex-col gap-3.5">
              <div>
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full rounded-sm border border-[#DEEDFF] bg-[#F2F8FF] px-4 py-2.5 text-lg font-medium text-[#1B1C17] outline-none focus:border-[#0668E1]"
                />
                {errors.name && (
                  <p className="mt-1 text-sm font-medium text-red-600">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <input
                  type="text"
                  name="company"
                  placeholder="Company Name"
                  value={formData.company}
                  onChange={handleChange}
                  className="w-full rounded-sm border border-[#DEEDFF] bg-[#F2F8FF] px-4 py-2.5 text-lg font-medium text-[#1B1C17] outline-none focus:border-[#0668E1]"
                />
                {errors.company && (
                  <p className="mt-1 text-sm font-medium text-red-600">
                    {errors.company}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                <div>
                  <input
                    type="text"
                    name="phone"
                    placeholder="Phone Number"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full rounded-sm border border-[#DEEDFF] bg-[#F2F8FF] px-4 py-2.5 text-lg font-medium text-[#1B1C17] outline-none focus:border-[#0668E1]"
                  />
                  {errors.phone && (
                    <p className="mt-1 text-sm font-medium text-red-600">
                      {errors.phone}
                    </p>
                  )}
                </div>

                <div>
                  <input
                    type="email"
                    name="email"
                    placeholder="Business Email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full rounded-sm border border-[#DEEDFF] bg-[#F2F8FF] px-4 py-2.5 text-lg font-medium text-[#1B1C17] outline-none focus:border-[#0668E1]"
                  />
                  {errors.email && (
                    <p className="mt-1 text-sm font-medium text-red-600">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="relative">
                <select
                  name="tier"
                  value={formData.tier}
                  onChange={handleChange}
                  aria-label="Select Employer Tier"
                  className="w-full appearance-none rounded-sm border border-[#DEEDFF] bg-[#F2F8FF] py-2.5 pl-4 pr-10 text-lg font-medium text-[#1B1C17] outline-none focus:border-[#0668E1]"
                >
                  <option value="">Select Employer Tier</option>
                  <option value="2">Tier 02 · Diagnosis (Custom Pricing)</option>
                  <option value="3">Tier 03 · Alignment (Custom Pricing)</option>
                </select>
                <ChevronDown
                  aria-hidden="true"
                  className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-[#0668E1]"
                />
                {errors.tier && (
                  <p className="mt-1 text-sm font-medium text-red-600">
                    {errors.tier}
                  </p>
                )}
              </div>

              {submitError && (
                <p className="rounded-sm bg-red-50 px-3 py-2 text-sm font-medium text-red-700">
                  {submitError}
                </p>
              )}

              <div className="mt-2 flex flex-col items-center justify-between gap-3 sm:flex-row">
                <a
                  href={`https://mail.google.com/mail/?view=cm&fs=1&to=hello@connectec.app&su=${encodeURIComponent(
                    mailSubject
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-lg font-bold text-[#0668E1] hover:underline"
                >
                  <Mail className="size-4" aria-hidden="true" />
                  <span>Or email hello@connectec.app</span>
                </a>

                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex min-h-btn-h w-full cursor-pointer items-center justify-center gap-2 rounded-[clamp(6px,calc(8/1920*100vw),8px)] border-[2px] border-[#0668E1] bg-[#0668E1] px-6 py-2 text-lg font-bold text-white transition-all hover:brightness-105 disabled:opacity-60 sm:w-auto"
                >
                  {loading ? (
                    <>
                      <Loader2 className="size-4 animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <span>Request Plan Details</span>
                  )}
                </button>
              </div>
            </form>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
