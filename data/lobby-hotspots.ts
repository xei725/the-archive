export type LobbyDestination =
  | "/library"
  | "/gallery"
  | "/web"
  | "/audio"
  | "/diary"
  | "/who-am-i"
  | "/dont-click";

export type LobbyHotspot = {
  id:
    | "ez-library-icon"
    | "gallery-window"
    | "gallery-taskbar"
    | "ez-library-taskbar"
    | "web-window"
    | "web-taskbar"
    | "audio-icon"
    | "audio-window"
    | "audio-taskbar"
    | "notes-icon"
    | "diary-window"
    | "who-am-i-icon"
    | "dont-click-icon";
  label: string;
  href: LobbyDestination;
  x: number;
  y: number;
  width: number;
  height: number;
};

// Coordinates are normalized against the source image, never the browser viewport.
// They remain centralized here so the final source image can be calibrated without
// changing the lobby component or its contain/letterbox geometry.
export const lobbyHotspots: LobbyHotspot[] = [
  { id: "ez-library-icon", label: "Open EZ Library", href: "/library", x: 1.8, y: 8.5, width: 11.5, height: 16 },
  { id: "gallery-window", label: "Open Gallery", href: "/gallery", x: 64, y: 9, width: 34, height: 73 },
  { id: "gallery-taskbar", label: "Open Gallery from taskbar", href: "/gallery", x: 54, y: 92.5, width: 16, height: 7 },
  { id: "ez-library-taskbar", label: "Open EZ Library from taskbar", href: "/library", x: 35.5, y: 92.5, width: 18, height: 7 },
  { id: "web-window", label: "Open web.exe", href: "/web", x: 12.4, y: 43, width: 39, height: 45.3 },
  { id: "web-taskbar", label: "Open web.exe from taskbar", href: "/web", x: 20.2, y: 95.7, width: 12.6, height: 4.2 },
  { id: "audio-icon", label: "Open untitled.wav", href: "/audio", x: 1.6, y: 29.3, width: 7.5, height: 8.5 },
  { id: "audio-window", label: "Open untitled.wav player", href: "/audio", x: 53.4, y: 43, width: 19.9, height: 19.4 },
  { id: "audio-taskbar", label: "Open untitled.wav from taskbar", href: "/audio", x: 44.5, y: 95.7, width: 11.8, height: 4.2 },
  { id: "notes-icon", label: "Open notes.txt", href: "/diary", x: 1.6, y: 40.1, width: 7.5, height: 8.3 },
  { id: "diary-window", label: "Open diary notepad", href: "/diary", x: 48, y: 7, width: 29.1, height: 34.4 },
  { id: "who-am-i-icon", label: "Open who am i.jpg", href: "/who-am-i", x: 1.4, y: 50.6, width: 7.9, height: 8.5 },
  { id: "dont-click-icon", label: "Open don't click", href: "/dont-click", x: 1.4, y: 73.8, width: 7.9, height: 10.5 },
];
