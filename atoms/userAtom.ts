import { User } from "@/types/user";
import { createAtomWithStorage } from "@/utils";

const defaultUser: User = {};

export const userAtom = createAtomWithStorage<User>("user", defaultUser);
