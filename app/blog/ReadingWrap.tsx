"use client";

import { useEffect, useRef } from "react";
import { useSelectedLayoutSegment } from "next/navigation";

/* Headings that introduce a short summary block. The block under them is
   shown as a soft grey callout. Matched on text because posts written in JSX
   carry no id or class on these headings. */
const CALLOUT_HEADINGS = /^(in short|key takeaways|tl;dr|the 30-second answer|the short answer)$/i;

export function ReadingWrap({
  fontClass,
  children,
}: {
  fontClass: string;
  children: React.ReactNode;
}) {
  // null on /blog (the index), the slug on /blog/<slug>.
  const segment = useSelectedLayoutSegment();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root || !segment) return;
    root.querySelectorAll(".op-page-inner h2").forEach((h) => {
      if (!CALLOUT_HEADINGS.test((h.textContent || "").trim())) return;
      const next = h.nextElementSibling;
      if (!next || !/^(UL|OL|P)$/.test(next.tagName)) return;
      h.classList.add("rd-callout-head");
      next.classList.add("rd-callout-body");
    });
  }, [segment]);

  return (
    <div ref={ref} className={segment ? `reading ${fontClass}` : fontClass}>
      {children}
    </div>
  );
}
