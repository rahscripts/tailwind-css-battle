'use client';

import { useRef, useEffect } from 'react';
import type { EditorProps } from '@/types';

export default function Editor({ value, onChange, maxChars = 500 }: EditorProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const charCount = value.length;
  const isOverLimit = charCount > maxChars;

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.focus();
    }
  }, []);

  return (
    <div id="editor-container" className="flex flex-col h-full">
      {/* Editor header */}
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-border">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-danger/60" />
            <div className="w-3 h-3 rounded-full bg-warning/60" />
            <div className="w-3 h-3 rounded-full bg-success/60" />
          </div>
          <span className="text-xs text-text-muted ml-2">tailwind-classes.css</span>
        </div>
        <div className="flex items-center gap-2">
          <span
            className={`text-xs font-medium ${
              isOverLimit ? 'text-danger' : 'text-text-muted'
            }`}
          >
            {charCount}
            <span className="text-text-dim">/{maxChars}</span>
          </span>
        </div>
      </div>

      {/* Textarea */}
      <div className="relative flex-1 p-4">
        {/* Line numbers gutter */}
        <div className="absolute left-0 top-0 bottom-0 w-10 flex flex-col items-end pr-2 pt-4 text-xs text-text-dim select-none border-r border-border/50">
          <span className="leading-6">1</span>
          <span className="leading-6">2</span>
          <span className="leading-6">3</span>
        </div>

        <textarea
          id="editor-textarea"
          ref={textareaRef}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Type your Tailwind classes here..."
          spellCheck={false}
          className="w-full h-full resize-none bg-transparent text-text-primary text-sm leading-6 pl-8 outline-none placeholder:text-text-dim/50 font-mono"
        />
      </div>

      {/* Editor footer hints */}
      <div className="px-4 py-2 border-t border-border/50 flex items-center gap-4">
        <span className="text-[10px] text-text-dim">
          TIP: Use space-separated Tailwind utility classes
        </span>
      </div>
    </div>
  );
}
