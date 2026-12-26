import type { ReactNode } from "react";

type IconName = "spark" | "message" | "plus" | "send" | "book" | "headset" | "arrow" | "menu" | "clock" | "check" | "file" | "close";
const paths: Record<IconName, ReactNode> = {
  spark: <><path d="M12 2.5 14.4 9.6 21.5 12l-7.1 2.4L12 21.5l-2.4-7.1L2.5 12l7.1-2.4Z" /></>,
  message: <><path d="M20 11.5a8 8 0 0 1-8 8H5l1.5-4A8 8 0 1 1 20 11.5Z" /><path d="M9 11h6" /></>,
  plus: <path d="M12 5v14M5 12h14" />,
  send: <><path d="m21 3-7 18-3.5-7.5L3 10Z" /><path d="m10.5 13.5 5-5" /></>,
  book: <><path d="M4 5.5c3-1.5 5.5-1.3 8 .5 2.5-1.8 5-2 8-.5v13c-3-1.5-5.5-1.3-8 .5-2.5-1.8-5-2-8-.5Z" /><path d="M12 6v13" /></>,
  headset: <><path d="M4 13v-2a8 8 0 0 1 16 0v2M4 13h3v5H5a1 1 0 0 1-1-1Zm16 0h-3v5h2a1 1 0 0 0 1-1Z" /><path d="M17 19c-1 2-3 2-5 2" /></>,
  arrow: <path d="m14 6-6 6 6 6M8 12h12" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  check: <path d="m5 12 4 4L19 6" />,
  file: <><path d="M6 3h8l4 4v14H6Z" /><path d="M14 3v5h4M9 12h6M9 16h6" /></>,
  close: <path d="m6 6 12 12M18 6 6 18" />,
};

export function ChatIcon({ name, size = 20 }: { name: IconName; size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}
