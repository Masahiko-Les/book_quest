import type { ReactNode } from "react";
import type { Book } from "@/lib/types";
import BookCover from "./BookCover";

// 届いた本1冊ぶんの表示
export default function BookItem({ b, action }: { b: Book; action?: ReactNode }) {
  return (
    <div className="grid grid-cols-[54px_minmax(0,1fr)] gap-3.5 border-t border-dashed border-line py-3.5">
      <BookCover title={b.title} />
      <div>
        <h4 className="m-0 text-[18px]">『{b.title}』</h4>
        <div className="text-[13px] text-sub">
          {b.author} ／ 紹介：{b.by}
        </div>
        <p className="my-1.5">{b.reason}</p>
        {b.quote && (
          <blockquote className="my-1.5 rounded-[0_8px_8px_0] border-s-[3px] border-gold bg-paper px-3 py-1.5 text-[15px]">{b.quote}</blockquote>
        )}
        {action}
      </div>
    </div>
  );
}
