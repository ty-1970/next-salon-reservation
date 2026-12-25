"use client";

import { useEffect, useState } from "react";
import { menus, stylists, timeSlots } from "@/data/salon";
import type { Booking } from "@/data/salon";
import { loadBookings, saveBookings } from "@/lib/bookings";

type Step = "select" | "input" | "confirm" | "done";

function todayString() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export default function BookingSelect() {
  const [step, setStep] = useState<Step>("select");
  const [menuId, setMenuId] = useState("cut");
  const [stylistId, setStylistId] = useState("");
  const [date, setDate] = useState(todayString());
  const [time, setTime] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const saved = loadBookings();
    if (saved === null) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setBookings([
        {
          id: "sample-1",
          menuId: "cut",
          stylistId: "sato",
          date: todayString(),
          time: "14:00",
          name: "山田",
          phone: "090-0000-0000",
          email: "yamada@example.com",
        },
      ]);
    } else {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setBookings(saved);
    }
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) {
      saveBookings(bookings);
    }
  }, [bookings, loaded]);

  function isBooked(slot: string) {
    return bookings.some(
      (booking) =>
        booking.stylistId === stylistId &&
        booking.date === date &&
        booking.time === slot
    );
  }

  function goToInput() {
    if (stylistId === "" || time === "") {
      setError("担当者と時間を選んでください。");
      return;
    }
    setError("");
    setStep("input");
  }

  function goToConfirm() {
    if (name.trim() === "" || phone.trim() === "" || email.trim() === "") {
      setError("名前・電話番号・メールアドレスをすべて入力してください。");
      return;
    }
    if (!email.includes("@")) {
      setError("メールアドレスの形式を確認してください。");
      return;
    }
    if (!/^[0-9-]+$/.test(phone)) {
      setError("電話番号は数字とハイフンで入力してください。");
      return;
    }
    setError("");
    setStep("confirm");
  }

  function confirmBooking() {
    if (isBooked(time)) {
      setError("その時間枠はすでに予約されています。選び直してください。");
      setStep("select");
      return;
    }
    const newBooking: Booking = {
      id: String(Date.now()),
      menuId,
      stylistId,
      date,
      time,
      name,
      phone,
      email,
    };
    setBookings([...bookings, newBooking]);
    setStep("done");
  }

  const selectedMenu = menus.find((menu) => menu.id === menuId);
  const selectedStylist = stylists.find((stylist) => stylist.id === stylistId);

  if (step === "done") {
    return (
      <div>
        <h2>予約が完了しました</h2>
        <p>
          {date} {time}／{selectedStylist?.name}／{selectedMenu?.name}
        </p>
        <p>{name}様、ご来店をお待ちしています。</p>
      </div>
    );
  }

  if (step === "confirm") {
    return (
      <div>
        <h2>予約内容の確認</h2>
        <table className="confirm-table">
          <tbody>
            <tr>
              <th>メニュー</th>
              <td>
                {selectedMenu?.name}　¥{selectedMenu?.price.toLocaleString()}
              </td>
            </tr>
            <tr>
              <th>担当者</th>
              <td>{selectedStylist?.name}</td>
            </tr>
            <tr>
              <th>日時</th>
              <td>
                {date} {time}
              </td>
            </tr>
            <tr>
              <th>名前</th>
              <td>{name}</td>
            </tr>
            <tr>
              <th>電話番号</th>
              <td>{phone}</td>
            </tr>
            <tr>
              <th>メールアドレス</th>
              <td>{email}</td>
            </tr>
          </tbody>
        </table>
        <div className="form-actions">
          <button type="button" className="choice" onClick={() => setStep("input")}>
            戻る
          </button>
          <button type="button" className="button" onClick={confirmBooking}>
            予約を確定する
          </button>
        </div>
      </div>
    );
  }

  if (step === "input") {
    return (
      <div>
        <h2>お客様情報</h2>
        <p>
          {date} {time}／{selectedStylist?.name}／{selectedMenu?.name}
        </p>
        {error !== "" && <p className="error">{error}</p>}
        <label className="form-label">
          名前（必須）
          <input
            type="text"
            value={name}
            placeholder="例：山田 花子"
            onChange={(event) => setName(event.target.value)}
          />
        </label>
        <label className="form-label">
          電話番号（必須）
          <input
            type="tel"
            value={phone}
            placeholder="例：090-1234-5678"
            onChange={(event) => setPhone(event.target.value)}
          />
        </label>
        <label className="form-label">
          メールアドレス（必須）
          <input
            type="email"
            value={email}
            placeholder="例：hanako@example.com"
            onChange={(event) => setEmail(event.target.value)}
          />
        </label>
        <div className="form-actions">
          <button type="button" className="choice" onClick={() => setStep("select")}>
            戻る
          </button>
          <button type="button" className="button" onClick={goToConfirm}>
            確認へ進む
          </button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <h2>メニュー</h2>
      <div className="choice-row">
        {menus.map((menu) => (
          <button
            key={menu.id}
            type="button"
            className={menuId === menu.id ? "choice selected" : "choice"}
            onClick={() => setMenuId(menu.id)}
          >
            {menu.name}　¥{menu.price.toLocaleString()}
          </button>
        ))}
      </div>

      <h2>担当者</h2>
      <div className="choice-row">
        {stylists.map((stylist) => (
          <button
            key={stylist.id}
            type="button"
            className={stylistId === stylist.id ? "choice selected" : "choice"}
            onClick={() => {
              setStylistId(stylist.id);
              setTime("");
            }}
          >
            {stylist.name}
          </button>
        ))}
      </div>

      <h2>日付</h2>
      <input
        type="date"
        value={date}
        min={todayString()}
        onChange={(event) => {
          setDate(event.target.value);
          setTime("");
        }}
      />

      <h2>時間</h2>
      {stylistId === "" ? (
        <p>担当者を選んでください。</p>
      ) : (
        <div className="choice-row">
          {timeSlots.map((slot) => {
            const booked = isBooked(slot);
            return (
              <button
                key={slot}
                type="button"
                disabled={booked}
                className={time === slot ? "choice selected" : "choice"}
                onClick={() => setTime(slot)}
              >
                {booked ? `${slot} ×` : slot}
              </button>
            );
          })}
        </div>
      )}

      {error !== "" && <p className="error">{error}</p>}

      <div className="form-actions">
        <button type="button" className="button" onClick={goToInput}>
          お客様情報の入力へ
        </button>
      </div>
    </div>
  );
}
