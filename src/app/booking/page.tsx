import type { Metadata } from "next";
import BookingSelect from "@/components/BookingSelect";

export const metadata: Metadata = {
  title: "予約 | そらいろサロン",
  description: "メニュー・担当者・日時を選んで予約できます。",
};

export default function BookingPage() {
  return (
    <div className="container">
      <h1>予約</h1>
      <BookingSelect />
    </div>
  );
}
