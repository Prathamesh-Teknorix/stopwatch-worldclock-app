import { create } from "zustand";

export interface Lap {
  id: number;
  time: string;
}

interface StopwatchState {
  time: number;
  running: boolean;
  laps: Lap[];
  start: () => void;
  pause: () => void;
  reset: () => void;
  addLap: () => void;
  deleteLap: (id: number) => void;
  incrementTime: (ms: number) => void;
}

export const useStopwatchStore = create<StopwatchState>((set, get) => ({
  time: 0,
  running: false,
  laps: [],
  start: () => set({ running: true }),
  pause: () => set({ running: false }),
  reset: () => set({ time: 0 }),
  incrementTime: (ms: number) => set({ time: get().time + ms }),
  addLap: () => {
    const { laps, time } = get();
    const newLap = { id: laps.length + 1, time: formatTime(time) };
    set({ laps: [...laps, newLap] });
  },
  deleteLap: (id: number) => {
    const { laps } = get();
    set({ laps: laps.filter((lap) => lap.id !== id) });
  },
}));

export const formatTime = (time: number) => {
  const minutes = Math.floor(time / 60000);
  const seconds = Math.floor((time % 60000) / 1000);
  const milliseconds = Math.floor((time % 1000) / 10);
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2,"0")}.${String(milliseconds).padStart(2,"0")}`;
};
