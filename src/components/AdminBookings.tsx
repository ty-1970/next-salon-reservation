"use client";

import { useEffect, useState } from "react";
import { menus, stylists } from "@/data/salon";
import type { Booking } from "@/data/salon";
import { loadBookings, saveBookings } from "@/lib/bookings";

export default function AdminBookings() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loaded, setLoaded] = useState(false);

useEffect(() => {
  const saved = loadBookings();
  // eslint-disable-next-line react-hooks/set-state-in-effect
  setBookings(saved ?? []);
  // eslint-disable-next-line react-hooks/set-state-in-effect
  setLoaded(true);
}, []);

  function cancelBooking(id: string) {
    const next = bookings.filter((booking) => booking.id !== id);
    setBookings(next);
    saveBookings(next);
  }

  if (!loaded) {
    return <p>読み込み中です…</p>;
  }

  if (bookings.length === 0) {
    return <p>予約はまだありません。</p>;
  }

  const sorted = [...bookings].sort((a, b) =>
    `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`)
  );

  return (
    <table className="admin-table">
      <thead>
        <tr>
          <th>日時</th>
          <th>担当者</th>
          <th>メニュー</th>
          <th>お客様</th>
          <th>連絡先</th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        {sorted.map((booking) => (
          <tr key={booking.id}>
            <td>
              {booking.date} {booking.time}
            </td>
            <td>{stylists.find((stylist) => stylist.id === booking.stylistId)?.name}</td>
            <td>{menus.find((menu) => menu.id === booking.menuId)?.name}</td>
            <td>{booking.name}</td>
            <td>
              {booking.phone}
              <br />
              {booking.email}
            </td>
            <td>
              <button
                type="button"
                className="choice"
                onClick={() => cancelBooking(booking.id)}
              >
                キャンセル
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
