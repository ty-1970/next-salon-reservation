import Link from "next/link";

export default function Home() {
  return (
    <div className="container">
      <section className="hero">
        <h1>髪と心を、軽くする。</h1>
        <p>そらいろサロンは、日常に寄り添う美容室です。</p>
        <Link href="/booking" className="button">
          予約はこちら
        </Link>
      </section>

      <section>
        <h2>メニュー</h2>
        <ul className="menu-list">
          <li>カット　¥4,400</li>
          <li>カラー　¥7,700</li>
          <li>パーマ　¥8,800</li>
          <li>トリートメント　¥3,300</li>
        </ul>
      </section>
    </div>
  );
}
