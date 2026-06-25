import React from "react";
import NotificationPill from "./components/NotificationPill";
import FAQSection from "./components/FAQSection";

export default function App() {
  const steps = [
    { num: "01", text: "Tap \"Start now\" below" },
    { num: "02", text: "Verify your email & details" },
    { num: "03", text: "Complete 3–5 sponsored deals" },
    { num: "04", text: "Receive your coupon" }
  ];

  const REDIRECT_URL = "https://trksy.org/aff_c?offer_id=1326&aff_id=144361";

  return (
    <div className="min-h-screen w-full bg-[#e8f4fb] flex flex-col items-center justify-start py-8 px-4 font-sans antialiased selection:bg-[#00a2e8] selection:text-white">
      {/* Container wrapping the page content to constraint its max-width */}
      <div className="w-full max-w-[420px] flex flex-col items-center gap-5">
        
        {/* Dynamic Claim Notification */}
        <NotificationPill />

        {/* Ticketmaster Logo */}
        <div className="flex items-start justify-center select-none pt-2">
          <h1 className="text-[34px] font-black italic text-[#00a2e8] tracking-tight flex items-start leading-none">
            ticketmaster
            <span className="text-[11px] font-extrabold not-italic ml-0.5 mt-1 select-none">
              ®
            </span>
          </h1>
        </div>

        {/* Main Promo Card */}
        <div className="w-full bg-[#dff0fa] rounded-[28px] p-7 md:p-8 flex flex-col items-center gap-7 shadow-[0_8px_32px_rgba(0,162,232,0.05)] border border-[#d2ebf9]">
          
          {/* Active Claimers Badge */}
          <div className="flex items-center gap-2 bg-white rounded-full px-5 py-2.5 text-[12px] font-extrabold text-gray-800 tracking-wider uppercase select-none shadow-[0_2px_10px_rgba(0,162,232,0.06)]">
            <span className="w-2.5 h-2.5 rounded-full bg-[#26d07c] shrink-0 animate-pulse-custom" />
            600+ Users Claimed So Far
          </div>

          {/* Headline */}
          <div className="text-center flex flex-col gap-1 select-none">
            <span className="block text-[28px] md:text-[32px] font-extrabold text-[#0d2d4a] leading-tight tracking-tight">
              Get up to a
            </span>
            <span className="block text-[36px] md:text-[40px] font-black text-[#0d2d4a] leading-tight tracking-tight">
              <span className="text-[#00a2e8] italic mr-1">$1,000</span> Coupon
            </span>
          </div>

          {/* Steps List (Individual Cards) */}
          <div className="w-full flex flex-col gap-3">
            {steps.map((step) => (
              <div
                key={step.num}
                className="flex items-center gap-4 bg-white rounded-[20px] p-4.5 px-5 shadow-[0_4px_12px_rgba(0,162,232,0.03)] border border-[#f0f8fd] transition-all duration-200 hover:shadow-[0_6px_16px_rgba(0,162,232,0.06)] select-none"
              >
                <span className="flex items-center justify-center w-[34px] h-[34px] rounded-full bg-black text-white text-[13px] font-black shrink-0 select-none">
                  {step.num}
                </span>
                <span className="text-[16px] font-extrabold text-[#0d2d4a] leading-snug">
                  {step.text}
                </span>
              </div>
            ))}
          </div>

          {/* Interactive CTA Link */}
          <a
            href={REDIRECT_URL}
            className="w-full bg-gradient-to-r from-[#00b8f5] to-[#0091d5] text-white text-center py-4.5 rounded-full text-[20px] font-extrabold shadow-[0_6px_24px_rgba(0,162,232,0.35)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_30px_rgba(0,162,232,0.45)] active:translate-y-0 select-none block cursor-pointer"
          >
            Start now
          </a>

          {/* Eligibility Disclaimer */}
          <p className="text-[12.5px] font-bold text-[#4499cc] text-center leading-normal select-none px-2">
            Sponsored deals completion required for eligibility.
          </p>

        </div>

        {/* Quick Questions FAQ Accordion */}
        <FAQSection />

      </div>
    </div>
  );
}
