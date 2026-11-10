import React, { useState, useMemo, useRef, useLayoutEffect, useEffect } from 'react';
import { ChevronDown, BookOpen } from 'lucide-react';
import { prepare, layout } from '../../utils/pretext';

interface AccordionItemData {
  title: string;
  content: string;
}

interface PretextAccordionProps {
  manualTitle: string;
  sections: AccordionItemData[];
  accentColor?: string;
}

interface AccordionItemProps {
  title: string;
  content: string;
  contentWidth: number;
  accentColor: string;
  defaultOpen?: boolean;
}

// AGENTS.md Rule 3 Target Typography Specification
const FONT_FAMILY = 'ui-sans-serif, system-ui, -apple-system, sans-serif';
const FONT_SIZE_PX = 13;
const FONT_SPEC = `${FONT_SIZE_PX}px ${FONT_FAMILY}`;
const LINE_HEIGHT_PX = 18;

const AccordionItem: React.FC<AccordionItemProps> = ({
  title,
  content,
  contentWidth,
  accentColor,
  defaultOpen = false,
}) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  // 1. Prepare text once per content string
  const prepared = useMemo(() => {
    return prepare(content, FONT_SPEC, { whiteSpace: 'pre-wrap' });
  }, [content]);

  // 2. Compute the layout height purely mathematically (zero DOM reflows)
  const { height } = useMemo(() => {
    if (contentWidth <= 0) {
      return { lineCount: 3, height: LINE_HEIGHT_PX * 3 };
    }
    return layout(prepared, contentWidth, LINE_HEIGHT_PX);
  }, [prepared, contentWidth]);

  return (
    <div className="border-b border-gray-800/60 last:border-0 overflow-hidden">
      <button
        type="button"
        aria-expanded={isOpen}
        onClick={(e) => {
          e.stopPropagation();
          setIsOpen((prev) => !prev);
        }}
        className="w-full flex items-center justify-between py-3.5 md:py-4 text-left group hover:bg-gray-900/40 px-4 -mx-4 rounded-lg transition-colors"
      >
        <span
          className="text-sm font-semibold text-gray-200 transition-colors tracking-tight pr-3"
          style={{ color: isOpen ? accentColor : undefined }}
        >
          {title}
        </span>

        <ChevronDown
          size={16}
          className="text-gray-500 group-hover:text-gray-300 transition-transform duration-200 shrink-0"
          style={{ transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}
        />
      </button>

      <div
        style={{
          maxHeight: isOpen ? `${height + 28}px` : '0px',
          opacity: isOpen ? 1 : 0,
        }}
        className="transition-all duration-200 ease-out overflow-hidden"
      >
        <div
          className="pb-5 pt-1 text-gray-300 font-normal whitespace-pre-wrap"
          style={{
            fontFamily: FONT_FAMILY,
            fontSize: `${FONT_SIZE_PX}px`,
            lineHeight: `${LINE_HEIGHT_PX}px`,
          }}
        >
          {content}
        </div>
      </div>
    </div>
  );
};

export const PretextAccordion: React.FC<PretextAccordionProps> = ({
  manualTitle,
  sections,
  accentColor = '#60A5FA',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [contentWidth, setContentWidth] = useState(0);

  // Measure content box synchronously before first paint
  useLayoutEffect(() => {
    if (containerRef.current) {
      const style = window.getComputedStyle(containerRef.current);
      const padX =
        parseFloat(style.paddingLeft || '0') +
        parseFloat(style.paddingRight || '0');
      const width = Math.round(
        containerRef.current.getBoundingClientRect().width - padX
      );
      if (width > 0) setContentWidth(width);
    }
  }, []);

  // Stable ResizeObserver on stationary parent container (AGENTS.md Rule 4)
  useEffect(() => {
    if (!containerRef.current) return;

    const observer = new ResizeObserver((entries) => {
      if (!entries || entries.length === 0) return;
      // entries[0].contentRect.width is already the exact inner content width (excluding padding)
      const nextWidth = Math.round(entries[0].contentRect.width);
      setContentWidth((prev) => (prev !== nextWidth ? nextWidth : prev));
    });

    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      className="w-full bg-[#111318]/80 border border-gray-800/80 rounded-xl p-5 md:p-6"
    >
      <div className="flex items-center justify-between gap-2.5 mb-3 border-b border-gray-800/80 pb-3 select-none">
        <div className="flex items-center gap-2 min-w-0">
          <BookOpen size={15} className="shrink-0" style={{ color: accentColor }} />
          <h3 className="text-xs font-bold tracking-wide text-gray-200 truncate">
            {manualTitle}
          </h3>
        </div>
        <span className="text-[11px] text-gray-500 tabular-nums shrink-0">
          {sections.length} Sections
        </span>
      </div>

      <div className="space-y-0.5">
        {sections.map((section, index) => (
          <AccordionItem
            key={index}
            title={section.title}
            content={section.content}
            contentWidth={contentWidth}
            accentColor={accentColor}
            defaultOpen={index === 0}
          />
        ))}
      </div>
    </div>
  );
};
