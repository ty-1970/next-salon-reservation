import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "そらいろサロン | 美容室",
  description: "メニュー・担当者・日時を選んで予約できる美容室そらいろサロンの予約サイトです。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body>
        <header className="site-header">
          <div className="container header-inner">
            <Link href="/" className="logo">
              そらいろサロン
            </Link>
            <nav className="site-nav">
              <Link href="/booking">予約</Link>
              <Link href="/admin">管理</Link>
            </nav>
          </div>
        </header>
        <main>{children}</main>
        <footer className="site-footer">
          <div className="container">
            <p>そらいろサロン　営業時間 10:00〜19:00</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
