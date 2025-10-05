import { create } from "zustand";
import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
import timezone from "dayjs/plugin/timezone";
// import { message } from "antd";

dayjs.extend(utc);
dayjs.extend(timezone);

export interface Clock {
  country: string;
  tz: string;
}

interface ClockState {
  clocks: Clock[];
  addClock: (clock: Clock) => void;
  resetClocks: () => void;
}

export const useClockStore = create<ClockState>((set, get) => ({
  clocks: [],
  addClock: (clock: Clock) => {
    const { clocks } = get();
    const exists = clocks.find((c) => c.country === clock.country);
    if (exists) {
      alert(
        "This country clock already added, Please choose different options"
      );
      return;
    }
    set({ clocks: [...clocks, clock] });
  },
  resetClocks: () => set({ clocks: [] }),
}));
