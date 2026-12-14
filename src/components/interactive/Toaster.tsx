"use client";

import { AnimatePresence, motion } from "motion/react";
import { Check } from "lucide-react";
import { useEffect, useState } from "react";
import { EVENTS } from "@/lib/events";
import { GlassPane } from "@/components/ui/Glass";

export function Toaster() {
  const [message, setMessage] = useState<{ id: number; text: string } | null>(null);

  useEffect(() => {
    let timer = 0;
    const onToast = (e: Event) => {
      const text = (e as CustomEvent<string>).detail;
      setMessage({ id: Date.now(), text });
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setMessage(null), 2400);
    };
    window.addEventListener(EVENTS.toast, onToast);
    return () => {
      window.removeEventListener(EVENTS.toast, onToast);
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <div aria-live="polite" role="status" className="pointer-events-none fixed inset-x-0 bottom-6 z-[90] flex justify-center">
      <AnimatePresence>
        {message && (
          <motion.div
            key={message.id}
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            data-glass-skip=""
            className="relative isolate flex items-center gap-2 rounded-full px-4 py-2.5 text-sm text-ink"
          >
            <GlassPane tint={0.7} />
            <Check className="size-4 text-violet" aria-hidden />
            {message.text}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
