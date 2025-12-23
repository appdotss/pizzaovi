import { OrderItem } from "@/types/order";
import { atom } from "jotai";

export const selectedOrderAtom = atom<OrderItem | null>(null);
