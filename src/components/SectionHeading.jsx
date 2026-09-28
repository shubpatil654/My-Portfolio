import React from 'react';
import { motion } from 'framer-motion';

export default function SectionHeading({
  label,
  title,
  highlightWord,
  description,
  action,
  align = 'left',
  theme = 'light',
  className = '',
}) {
  const isDark = theme === 'dark';

  return (
    <div className={`flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-16 ${className}`}>
      <div className={`max-w-2xl ${align === 'center' ? 'text-center mx-auto' : ''}`}>
        {label && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase mb-4"
            style={{
              backgroundColor: isDark ? 'rgba(36, 107, 253, 0.15)' : '#EEF4FF',
              color: isDark ? '#60A5FA' : '#246BFD',
              border: isDark ? '1px solid rgba(96, 165, 250, 0.2)' : '1px solid #D9E6FF',
            }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-brand-blue animate-pulse"></span>
            {label}
          </motion.div>
        )}

        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className={`section-title font-extrabold tracking-tight ${
            isDark ? 'text-white' : 'text-brand-text'
          }`}
        >
          {title}
          {highlightWord && (
            <span className="text-brand-blue ml-2">{highlightWord}</span>
          )}
        </motion.h2>

        {description && (
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className={`mt-4 text-base md:text-lg leading-relaxed ${
              isDark ? 'text-brand-footer-muted' : 'text-brand-muted'
            }`}
          >
            {description}
          </motion.p>
        )}
      </div>

      {action && (
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex-shrink-0"
        >
          {action}
        </motion.div>
      )}
    </div>
  );
}
