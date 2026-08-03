export type EntranceHotspot = {
  id: "masked-guest" | "background-door" | "table-documents" | "dark-corner";
  label: string;
  href: string;
  x: number;
  y: number;
  width: number;
  height: number;
};

export const entranceHotspots: EntranceHotspot[] = [
  { id: "masked-guest", label: "Enter the old computer room", href: "/computer", x: 42, y: 20, width: 18, height: 66 },
  { id: "background-door", label: "Enter the gallery", href: "/gallery", x: 9, y: 0, width: 29, height: 24 },
  { id: "table-documents", label: "Enter the EZ Library", href: "/library", x: 30, y: 69, width: 38, height: 31 },
  { id: "dark-corner", label: "Enter the strange room", href: "/strange", x: 80, y: 0, width: 20, height: 40 },
];
