import { existsSync } from "node:fs";
import { join } from "node:path";
import { DesktopLobby } from "@/components/desktop-lobby";

const lobbyImagePath = join(process.cwd(), "public", "assets", "lobby", "desktop-lobby.png");

export default function ComputerPage() {
  return <DesktopLobby imageAvailable={existsSync(lobbyImagePath)} />;
}
