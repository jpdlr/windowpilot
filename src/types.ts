export type WindowRect = {
  app: string;
  x: number;
  y: number;
  w: number;
  h: number;
};

export type LayoutProfile = {
  name: string;
  display: string;
  windows: WindowRect[];
};
