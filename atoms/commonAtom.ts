import { appCommonValue } from "@/types/common";
import { atom } from "jotai";

const defaultCommonValue: appCommonValue = {
  restaurant_id: "",
  other_page: "",
};

export const commonAtom = atom(defaultCommonValue);
