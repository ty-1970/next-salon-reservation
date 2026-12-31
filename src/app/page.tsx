import Image from "next/image";
import Link from "next/link";
import { menus, stylists } from "@/data/salon";
import mainVisual from "@/assets/main-visual.webp";

export default function Home() {
  return (
    <div>
      <section className="hero">
        <Image
          src={mainVisual}
          alt="そらいろサロンの店内"
          className="hero-image"
          priority
        />
        <div className="hero-copy">
          <h1>髪と心を、軽くする。</h1>
          <p>そらいろサロンは、日常に寄り添う美容室です。</p>
          <Link href="/booking" className="button">
            予約はこちら
          </Link>
        </div>
      </section>

      <div className="container">
        <section className="section">
          <h2>メニュー</h2>
          <ul className="menu-list">
            {menus.map((menu) => (
              <li key={menu.id}>
                <span>{menu.name}</span>
                <span>¥{menu.price.toLocaleString()}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="section">
          <h2>担当者</h2>
          <ul className="stylist-list">
            {stylists.map((stylist) => (
              <li key={stylist.id}>{stylist.name}</li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
