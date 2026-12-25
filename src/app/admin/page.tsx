import type { Metadata } from "next";
import AdminBookings from "@/components/AdminBookings";

export const metadata: Metadata = {
  title: "管理画面 | そらいろサロン",
  description: "予約一覧の確認とキャンセルができます。",
};

export default function AdminPage() {
  return (
    <div className="container">
      <h1>管理画面</h1>
      <AdminBookings />
    </div>
  );
}
