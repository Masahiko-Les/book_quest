"use client";

import { useEffect, useRef, type ReactNode } from "react";

// ネイティブ <dialog> の外枠。背景クリック・×ボタン・Esc で閉じる
export default function DialogShell({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (d && !d.open) d.showModal();
  }, []);

  // 中身が変わったら上までスクロール
  useEffect(() => {
    if (ref.current) ref.current.scrollTop = 0;
  }, [title]);

  return (
    <dialog
      ref={ref}
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      className="m-auto max-h-[calc(100dvh-32px)] w-[min(640px,calc(100%-24px))] max-w-none rounded-[20px] border-0 bg-card p-0 text-ink"
    >
      <div className="flex items-start justify-between gap-2.5 px-5 pt-5">
        <h3 className="text-[26px]">{title}</h3>
        <button
          onClick={onClose}
          aria-label="閉じる"
          className="min-h-11 min-w-11 cursor-pointer rounded-full border border-line bg-bg text-[20px] text-ink"
        >
          ×
        </button>
      </div>
      <div className="px-5 pt-2 pb-[22px]">{children}</div>
    </dialog>
  );
}
