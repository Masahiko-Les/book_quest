import type { Metadata } from "next";
import { Zen_Antique, Zen_Maru_Gothic } from "next/font/google";
import Header from "@/components/Header";
import Toast from "@/components/Toast";
import Dialogs from "@/components/dialogs/Dialogs";
import { StoreProvider } from "@/lib/store";
import "./globals.css";

// 見出し：Zen Antique／本文：Zen Maru Gothic
const zenAntique = Zen_Antique({ weight: "400", subsets: ["latin"], variable: "--font-zen-antique" });
const zenMaru = Zen_Maru_Gothic({ weight: ["400", "500", "700"], subsets: ["latin"], variable: "--font-zen-maru" });

export const metadata: Metadata = {
  title: "ブッククエスト",
  description: "あなたの物語に、誰かの一冊を。悩みや夢をクエストとして掲示板に書くと、村の勇者たちが理由をそえて本を届けてくれます。",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ja" className={`${zenAntique.variable} ${zenMaru.variable}`}>
      <body>
        <StoreProvider>
          <Header />
          <main>{children}</main>
          <Dialogs />
          <Toast />
        </StoreProvider>
      </body>
    </html>
  );
}
