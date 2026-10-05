"use client";

import React, { useMemo } from "react";
import katex from "katex";
import { cn } from "@/lib/utils";

interface MathRendererProps {
  /**
   * Mixed content containing text and LaTeX formulas:
   * Inline: \( ... \) or $ ... $
   * Block: \[ ... \] or $$ ... $$
   */
  content?: string;
  /**
   * Pure formula string to render directly
   */
  math?: string;
  /**
   * Render directly as block (display mode)
   */
  block?: boolean;
  /**
   * Render directly as inline
   */
  inline?: boolean;
  /**
   * Additional CSS classes
   */
  className?: string;
}

function renderKatexToString(formula: string, displayMode: boolean): string {
  try {
    return katex.renderToString(formula.trim(), {
      displayMode,
      throwOnError: false,
      output: "htmlAndMathml",
      strict: false,
    });
  } catch (err) {
    console.warn("KaTeX rendering error:", err);
    return `<span class="text-rose-500 font-mono text-sm">${formula}</span>`;
  }
}

export function MathRenderer({
  content,
  math,
  block = false,
  inline = false,
  className,
}: MathRendererProps) {
  // Direct math prop rendering
  if (math !== undefined) {
    const isBlock = block || (!inline && block);
    const html = useMemo(() => renderKatexToString(math, isBlock), [math, isBlock]);

    if (isBlock) {
      return (
        <div
          className={cn("my-3 overflow-x-auto py-1 text-center font-normal", className)}
          dangerouslySetInnerHTML={{ __html: html }}
        />
      );
    }
    return (
      <span
        className={cn("inline-block font-normal", className)}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  }

  // Mixed text and math rendering
  const parts = useMemo(() => {
    if (!content) return [];

    // Split text into tokens:
    // 1. $$ ... $$ (block)
    // 2. \[ ... \] (block)
    // 3. \( ... \) (inline)
    // 4. $ ... $ (inline)
    const tokenRegex = /(\$\$[\s\S]*?\$\$|\\\[[\s\S]*?\\\]|\\\([\s\S]*?\\\)|\$(?:\\\$|[^$\n])+\$)/g;
    const tokens: Array<{ type: "text" | "inline-math" | "block-math"; value: string; html?: string }> = [];

    let lastIndex = 0;
    let match: RegExpExecArray | null;

    while ((match = tokenRegex.exec(content)) !== null) {
      const matchStart = match.index;
      if (matchStart > lastIndex) {
        tokens.push({
          type: "text",
          value: content.slice(lastIndex, matchStart),
        });
      }

      const raw = match[0];
      let formula = "";
      let isDisplay = false;

      if (raw.startsWith("$$") && raw.endsWith("$$")) {
        formula = raw.slice(2, -2);
        isDisplay = true;
      } else if (raw.startsWith("\\[") && raw.endsWith("\\]")) {
        formula = raw.slice(2, -2);
        isDisplay = true;
      } else if (raw.startsWith("\\(") && raw.endsWith("\\)")) {
        formula = raw.slice(2, -2);
        isDisplay = false;
      } else if (raw.startsWith("$") && raw.endsWith("$")) {
        formula = raw.slice(1, -1);
        isDisplay = false;
      }

      tokens.push({
        type: isDisplay ? "block-math" : "inline-math",
        value: formula,
        html: renderKatexToString(formula, isDisplay),
      });

      lastIndex = tokenRegex.lastIndex;
    }

    if (lastIndex < content.length) {
      tokens.push({
        type: "text",
        value: content.slice(lastIndex),
      });
    }

    return tokens;
  }, [content]);

  if (!content) return null;

  return (
    <span className={cn("leading-relaxed", className)}>
      {parts.map((part, idx) => {
        if (part.type === "block-math" && part.html) {
          return (
            <span
              key={idx}
              className="my-3 block overflow-x-auto py-1 text-center font-normal"
              dangerouslySetInnerHTML={{ __html: part.html }}
            />
          );
        }
        if (part.type === "inline-math" && part.html) {
          return (
            <span
              key={idx}
              className="inline-block px-0.5 font-normal align-middle"
              dangerouslySetInnerHTML={{ __html: part.html }}
            />
          );
        }
        return <span key={idx}>{part.value}</span>;
      })}
    </span>
  );
}

export default MathRenderer;
