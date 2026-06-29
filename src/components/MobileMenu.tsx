"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

type MobileMenuProps = {
  open: boolean;
  onClose: () => void;
  onNavigate: (id: string) => void;
};

const links = [
  { num: "01", label: "WORKS", id: "works" },
  { num: "02", label: "SERVICES", id: "services" },
  { num: "03", label: "ABOUT", id: "about" },
  { num: "04", label: "CONTACT", id: "contact" },
];

export default function MobileMenu({ open, onClose, onNavigate }: MobileMenuProps) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          style={{
            position: "fixed",
            inset: 0,
            backgroundColor: "rgba(15, 15, 15, 0.98)",
            backdropFilter: "blur(20px)",
            zIndex: 99999,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            padding: "40px",
          }}
        >
          <motion.button
            onClick={onClose}
            aria-label="Close menu"
            style={{
              position: "absolute",
              top: "40px",
              right: "40px",
              background: "rgba(255, 255, 255, 0.1)",
              border: "1px solid rgba(255, 255, 255, 0.15)",
              color: "#FFFFFF",
              width: "55px",
              height: "55px",
              borderRadius: "50%",
              cursor: "pointer",
            }}
            whileHover={{ scale: 1.05, backgroundColor: "rgba(255, 255, 255, 0.2)" }}
            whileTap={{ scale: 0.95 }}
            className="flex-center"
          >
            <X size={24} />
          </motion.button>

          {/* Menu Links */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "35px",
              textAlign: "center",
            }}
          >
            {links.map((link, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.08, duration: 0.4 }}
                onClick={() => {
                  onClose();
                  setTimeout(() => {
                    onNavigate(link.id);
                  }, 250);
                }}
                style={{
                  cursor: "pointer",
                  fontSize: "2.8rem",
                  fontWeight: 700,
                  fontFamily: "var(--font-syne)",
                  color: "#FFFFFF",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "15px",
                }}
                whileHover={{ scale: 1.05, color: "#CCCCCC" }}
              >
                <span
                  style={{
                    fontFamily: "var(--font-plus-jakarta)",
                    fontSize: "1rem",
                    fontWeight: 600,
                    color: "rgba(255, 255, 255, 0.4)",
                  }}
                >
                  / {link.num}
                </span>
                {link.label}
              </motion.div>
            ))}
          </div>

          {/* Footer info in overlay */}
          <div
            style={{
              position: "absolute",
              bottom: "40px",
              color: "rgba(255, 255, 255, 0.4)",
              fontSize: "0.85rem",
              fontFamily: "var(--font-plus-jakarta)",
              textAlign: "center",
            }}
          >
            <p>studio@orbixa.design</p>
            <p style={{ marginTop: "8px", fontSize: "0.75rem" }}>© 2026 ORBIXA. ALL RIGHTS RESERVED.</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
