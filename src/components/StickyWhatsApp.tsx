import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { useState, useEffect } from "react";
import WhatsAppMenu from "@/components/WhatsAppMenu";

const StickyWhatsApp = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handler = () => setVisible(window.scrollY > 500);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0, opacity: 0 }}
          className="fixed bottom-6 right-6 z-50"
        >
          <WhatsAppMenu align="end" side="top">
            <button
              type="button"
              className="w-14 h-14 rounded-full bg-primary flex items-center justify-center shadow-lg animate-pulse-glow [animation-iteration-count:2] hover:scale-110 active:scale-95 transition-transform"
              aria-label="Escribir por WhatsApp"
              title="Escribir por WhatsApp"
            >
              <MessageCircle className="text-primary-foreground" size={26} />
            </button>
          </WhatsAppMenu>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default StickyWhatsApp;
