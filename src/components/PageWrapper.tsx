import { useEffect } from "react";
import { motion } from "motion/react";

interface PageWrapperProps {
  children: React.ReactNode;
  showBackButton?: boolean;
}

export function PageWrapper({ children, showBackButton = true }: PageWrapperProps) {
  useEffect(() => {
    // Scroll to top when component mounts with immediate scroll to top
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}