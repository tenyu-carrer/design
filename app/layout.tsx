import type { ReactNode } from "react";

export const metadata = {
  title: "AI社員 SNS配信部",
  description: "Instagram / Threads / YouTube publishing endpoints for the AI employee system",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
