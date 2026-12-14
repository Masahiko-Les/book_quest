"use client";

import { useStore } from "@/lib/store";
import FinishDialog from "./FinishDialog";
import LetterDialog from "./LetterDialog";
import PostDialog from "./PostDialog";
import QuestDialog from "./QuestDialog";

// いま開いているダイアログを1つだけ表示する
export default function Dialogs() {
  const { dialog } = useStore();
  if (!dialog) return null;
  if (dialog.type === "quest") return <QuestDialog id={dialog.id} />;
  if (dialog.type === "post") return <PostDialog />;
  if (dialog.type === "finish") return <FinishDialog id={dialog.id} />;
  return <LetterDialog id={dialog.id} />;
}
