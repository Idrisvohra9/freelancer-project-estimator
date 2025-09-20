import React, { useCallback, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiChevronDown } from 'react-icons/fi';

interface SectionProps {
  title: string;
  children: React.ReactNode;
  isDarkMode?: boolean;
  collapsible?: boolean;
  className?: string;
}

export const Section: React.FC<SectionProps> = React.memo(({
  title,
  children,
  isDarkMode = false,
  collapsible = false,
  className = "",
}) => {
  const [isCollapsed, setIsCollapsed] = useState(false);

  const toggleCollapse = useCallback(() => {
    setIsCollapsed((prev) => !prev);
  }, []);

  return (
    <div className={`mb-8 ${className}`}>
      <div
        className={`flex items-center justify-between border-b-2 border-[#FCA311] pb-2 mb-4 ${
          collapsible ? "cursor-pointer" : ""
        }`}
        onClick={collapsible ? toggleCollapse : undefined}
      >
        <h2
          className={`text-xl font-bold ${
            isDarkMode ? "text-white" : "text-[#14213D]"
          }`}
        >
          {title}
        </h2>
        {collapsible && (
          <motion.button
            className={`flex items-center gap-1 text-sm px-2 py-1 rounded cursor-pointer`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <motion.div
              animate={{ rotate: isCollapsed ? 0 : 180 }}
              transition={{ duration: 0.2 }}
            >
              <FiChevronDown className="w-4 h-4" />
            </motion.div>
          </motion.button>
        )}
      </div>

      <AnimatePresence initial={false}>
        {!isCollapsed && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{
              duration: 0.3,
              ease: "easeInOut",
            }}
            style={{ overflowY: "hidden" }}
          >
            <div className="pt-2">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
});