"use client";

import { useState } from "react";
import { menus, stylists, timeSlots } from "@/data/salon";
import type { Booking } from "@/data/salon";

function todayString() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export default function BookingSelect() {
  const [menuId, setMenuId] = useState("cut");
  const [stylistId, setStylistId] = useState("");
  const [date, setDate] = useState(todayString());
  const [time, setTime] = useState("");

  const sampleBookings: Booking[] = [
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
  ];

  function isBooked(slot: string) {
    return sampleBookings.some(
      (booking) =>
        booking.stylistId === stylistId &&
        booking.date === date &&
        booking.time === slot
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

      <p className="selection-summary">
        選択中：
        {menus.find((menu) => menu.id === menuId)?.name}
        {stylistId !== "" &&
          ` ／ ${stylists.find((stylist) => stylist.id === stylistId)?.name}`}
        {` ／ ${date}`}
        {time !== "" && ` ／ ${time}`}
      </p>
    </div>
  );
}
