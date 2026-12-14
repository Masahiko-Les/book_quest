import { COL, hash } from "@/lib/hash";

// 本の表紙（タイトルから色が決まる）。large は読書中の大きいサイズ
export default function BookCover({ title, large = false }: { title: string; large?: boolean }) {
  return (
    <div
      className={`relative rounded-[3px_6px_6px_3px] shadow-[inset_6px_0_0_rgba(0,0,0,.18)] ${large ? "h-[102px] w-[72px]" : "h-[76px] w-[54px]"}`}
      style={{ background: COL[hash(title) % COL.length] }}
    />
  );
}
