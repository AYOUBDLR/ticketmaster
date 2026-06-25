import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Plus, Minus } from "lucide-react";
import { FAQ_ITEMS } from "../data";

export default function FAQSection() {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggleItem = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <div className="w-full max-w-[420px] mx-auto mt-8 px-4" id="faq-section">
      <h2 className="text-center text-[22px] font-black text-[#00a2e8] mb-5 select-none">
        Quick Questions
      </h2>
      
      <div className="flex flex-col gap-3">
        {FAQ_ITEMS.map((item) => {
          const isOpen = openId === item.id;
          return (
            <div
              key={item.id}
              className="bg-white rounded-[16px] border border-[#dff0fa] overflow-hidden shadow-[0_2px_8px_rgba(0,162,232,0.04)] transition-all duration-300 hover:shadow-[0_4px_14px_rgba(0,162,232,0.08)]"
            >
              <button
                onClick={() => toggleItem(item.id)}
                className="w-full flex justify-between items-center text-left px-5 py-4.5 cursor-pointer focus:outline-none group select-none"
                aria-expanded={isOpen}
              >
                <span className="text-[15px] font-extrabold text-[#0d2d4a] pr-4 group-hover:text-[#00a2e8] transition-colors duration-200">
                  {item.question}
                </span>
                <span className="text-[#00a2e8] shrink-0 transition-transform duration-200">
                  {isOpen ? (
                    <Minus className="w-4 h-4 stroke-[3]" />
                  ) : (
                    <Plus className="w-4 h-4 stroke-[3]" />
                  )}
                </span>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2, ease: "easeOut" }}
                  >
                    <div className="px-5 pb-5 pt-1 text-[13.5px] font-semibold text-gray-600 leading-relaxed border-t border-[#f0f8fd]">
                      {item.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}
