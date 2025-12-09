import {
  User,
  Wallet,
  Landmark,
  Folder,
  Users as UsersIcon,
  Headphones,
  Star,
  Building,
  Briefcase,
  DollarSign,
  CreditCard,
} from "lucide-react";

export const TABS_CONFIG = {
  customer: [
    { id: "details", title: "פרטי לקוח", icon: User },
    { id: "communications", title: "תקשורת", icon: Headphones },
    { id: "bcards", title: "כרטיסי PAI", icon: CreditCard },
    { id: "wallets", title: "ארנקים", icon: Wallet },
    { id: "bank-accounts", title: "חשבונות בנק", icon: Landmark },
    { id: "credit-cards", title: "כרטיסי אשראי", icon: CreditCard },
    { id: "documents", title: "מסמכים שהועלו", icon: Folder },
    { id: "groups", title: "קבוצות השתייכות", icon: UsersIcon },
    { id: "calls", title: "תיעוד שיחות", icon: Headphones },
    { id: "preferences", title: "העדפות", icon: Star },
  ],
  agent: [
    { id: "details", title: "פרטי משווק", icon: Building },
    { id: "communications", title: "תקשורת", icon: Headphones },
    { id: "bcards", title: "כרטיסי PAI", icon: CreditCard },
    { id: "wallets", title: "ארנקים", icon: Wallet },
    { id: "credit-cards", title: "כרטיסי אשראי", icon: CreditCard },
    { id: "bank-accounts", title: "חשבונות בנק", icon: Landmark },
    { id: "groups", title: "קבוצות השתייכות", icon: UsersIcon },
    { id: "documents", title: "מסמכים שהועלו", icon: Folder },
    { id: "calls", title: "תיעוד שיחות", icon: Headphones },
    { id: "users", title: "משתמשים", icon: UsersIcon },
    { id: "stakeholders", title: "בעלי עניין", icon: Briefcase },
    { id: "pricing", title: "תוכניות תמחור", icon: DollarSign },
    { id: "preferences", title: "העדפות", icon: Star },
  ],
};
export const API_URL = import.meta.env.VITE_API_URL || "http://localhost:1337";
