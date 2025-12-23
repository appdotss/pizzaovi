import { Restaurant } from "@/types/restaurant";
import { createAtomWithStorage } from "@/utils";

export const restaurantAtom = createAtomWithStorage<Restaurant | null>(
  "selected-restaurant",
  null
);
