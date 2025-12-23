import { atom } from "jotai";

export interface NotificationValue {
  messageId?: string;
  notification?: {
    title?: string;
    body?: string;
  };
  data?: {
    type?: string;
    title?: string;
    body?: string;
    restaurant_id?: string;
    other_page?: string;
    [key: string]: any;
  };
  timestamp: number;
  isRead: boolean;
}

export const defaultNotificationValue: NotificationValue = {
  timestamp: 0,
  notification: {
    body: "",
    title: "",
  },
  isRead: false,
};

export const notificationsAtom = atom<NotificationValue[]>([]);
export const inAppNotificationAtom = atom<NotificationValue | null>(null);
