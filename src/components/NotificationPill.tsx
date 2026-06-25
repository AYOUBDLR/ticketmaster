import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { CUSTOMER_NAMES, CLAIM_AMOUNTS } from "../data";

export default function NotificationPill() {
  const [currentClaim, setCurrentClaim] = useState({ name: "Violet G.", amount: 850 });

  useEffect(() => {
    // Start interval to pick a new name and amount
    const interval = setInterval(() => {
      const randomName = CUSTOMER_NAMES[Math.floor(Math.random() * CUSTOMER_NAMES.length)];
      const randomAmount = CLAIM_AMOUNTS[Math.floor(Math.random() * CLAIM_AMOUNTS.length)];
      setCurrentClaim({ name: randomName, amount: randomAmount });
    }, 6000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="h-12 flex items-center justify-center overflow-hidden w-full px-4">
      <AnimatePresence mode="wait">
        <motion.div
          key={`${currentClaim.name}-${currentClaim.amount}`}
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.4, ease: "easeInOut" }}
          className="flex items-center gap-2.5 bg-white border border-[#d6eaf5] rounded-full px-5 py-2.5 text-[14px] font-semibold text-gray-800 shadow-[0_2px_8px_rgba(0,0,0,0.06)] select-none max-w-full"
        >
          <span className="bg-[#f5c518] text-[#333] font-black rounded px-1.5 py-0.5 text-[11px] leading-none select-none">
            TM
          </span>
          <span className="leading-none text-gray-700">
            {currentClaim.name} just claimed a <span className="text-[#00a2e8] font-extrabold">${currentClaim.amount}</span> coupon
          </span>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
