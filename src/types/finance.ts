export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone?: string;
  avatarUrl?: string;
  emailNotifications: boolean;
  createdAt: string;
}

export interface Transaction {
  id: string;
  userId: string;
  groupId?: string;
  type: "income" | "expense";
  amount: number;
  description: string;
  categoryId: string;
  date: string;
  createdAt: string;
}

export interface Category {
  id: string;
  label: string;
  icon: string;
  color: string;
}

export interface Goal {
  id: string;
  userId: string;
  groupId?: string;
  title: string;
  targetAmount: number;
  currentAmount: number;
  period: "bimestral" | "trimestral" | "semestral" | "anual" | "personalizado";
  startDate: string;
  endDate: string;
  createdAt: string;
}

export interface Group {
  id: string;
  name: string;
  description?: string;
  ownerId: string;
  createdAt: string;
}

export interface GroupMember {
  id: string;
  groupId: string;
  userId: string;
  role: "owner" | "admin" | "member";
  joinedAt: string;
}

export interface SpendingLimit {
  id: string;
  userId: string;
  groupId?: string;
  amount: number;
  period: "weekly" | "monthly";
  categoryId?: string;
  createdAt: string;
}

export interface Notification {
  id: string;
  userId: string;
  type: "alert" | "info" | "success" | "warning";
  title: string;
  message: string;
  read: boolean;
  createdAt: string;
}
