export type ViewerProps = {
  photos: string[][];
  index: number;
  set: (n: number | null) => void;
};
export type EventProps = {
  item: (typeof import("./events").events)[number];
  open: () => void;
};
export type Clip = {
  src: string;
  poster: string;
  title: string;
  location: string;
  duration: string;
};
