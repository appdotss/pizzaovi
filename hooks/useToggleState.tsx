import { atom, useAtom } from "jotai";

type ToggleState = { [key: string]: boolean };

const toggleStateAtom = atom<ToggleState>({});

export default function useToggleState() {
  const [toggleValue, setState] = useAtom(toggleStateAtom);

  const setToggleState = (key: string) => {
    setState((prevState) => ({
      ...prevState,
      [key]: !prevState[key],
    }));
  };

  return { toggleValue, setToggleState };
}
