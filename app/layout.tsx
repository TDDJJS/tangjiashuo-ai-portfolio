import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "唐嘉硕 · AI 编程工程师",
  description: "唐嘉硕的个人作品集：AI 协同开发、数据处理与工程实践。",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="zh-CN"><body>{children}</body></html>;
}
