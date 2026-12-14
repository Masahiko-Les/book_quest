"use client";

import { useStore } from "@/lib/store";

// 画面下中央に下からすべり出て、2.6秒で消える
export default function Toast() {
  const { toastText, toastOn } = useStore();
  return (
    <div
      role="status"
      className={`fixed bottom-5 left-1/2 z-20 max-w-[calc(100%-24px)] rounded-full bg-ink px-5 py-3 text-center text-bg transition-transform duration-300 ${
        toastOn ? "-translate-x-1/2" : "-translate-x-1/2 translate-y-[120px]"
      }`}
    >
      {toastText}
    </div>
  );
}
