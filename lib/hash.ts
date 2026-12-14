// プロトタイプと同じ計算（同じデータなら同じ色・同じ花になる）
export const COL = ["#7a1f3d", "#3f7d4e", "#2f5d8a", "#b5602a", "#5b3f8c", "#1f6f6b", "#9a3b6b"];
export const FCOL = ["#f2b81f", "#e8607a", "#f08a3c", "#b98be0", "#ffffff", "#6fb7e8", "#f6d36b"];

export function hash(s: string): number {
  let h = 0;
  for (const c of String(s)) h = (h * 31 + c.charCodeAt(0)) | 0;
  return Math.abs(h);
}

export const uid = () => Math.random().toString(36).slice(2, 9);

export const today = () => {
  const d = new Date();
  return `${d.getMonth() + 1}/${d.getDate()}`;
};
