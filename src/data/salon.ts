export type Menu = {
  id: string;
  name: string;
  price: number;
};

export type Stylist = {
  id: string;
  name: string;
};

export type Booking = {
  id: string;
  menuId: string;
  stylistId: string;
  date: string;
  time: string;
  name: string;
  phone: string;
  email: string;
};

export const menus: Menu[] = [
  { id: "cut", name: "カット", price: 4400 },
  { id: "color", name: "カラー", price: 7700 },
  { id: "perm", name: "パーマ", price: 8800 },
  { id: "treatment", name: "トリートメント", price: 3300 },
];

export const stylists: Stylist[] = [
  { id: "sato", name: "佐藤" },
  { id: "suzuki", name: "鈴木" },
  { id: "takahashi", name: "高橋" },
];

export const timeSlots: string[] = [
  "10:00",
  "11:00",
  "12:00",
  "13:00",
  "14:00",
  "15:00",
  "16:00",
  "17:00",
  "18:00",
];
