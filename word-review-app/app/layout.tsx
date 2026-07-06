import type { ReactNode } from "react";

export const metadata = {
  title: "Word Review",
  description: "Student login demo"
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="zh-CN">
      <body
        style=
          fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial",
          margin: 0
        
      >
        {children}
      </body>
    </html>
  );
}
