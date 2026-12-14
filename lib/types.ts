export type Kind = "悩み" | "夢";
export type Status = "open" | "reading" | "done";
export type Filter = "all" | "悩み" | "夢" | "wait" | "mine";

export interface Book {
  id: string;
  title: string;
  author: string; // 空なら「著者不明」
  by: string; // 紹介した勇者名
  reason: string; // すすめる理由
  quote: string; // 心に残った一節（空でもよい）
}

export interface Quest {
  id: string;
  mine: boolean;
  name: string;
  kind: Kind;
  title: string;
  body: string;
  at: string; // 表示用の日付 "12/14"
  status: Status;
  chosen: string | null; // 読むと決めた Book の id
  books: Book[];
  review?: string;
  letter?: string;
}

export interface AppState {
  filter: Filter;
  quests: Quest[];
  hero?: string; // 前回使った勇者名
  fresh?: string; // 直前に花が咲いた Quest の id
}
