import { existsSync } from "node:fs";
import { join } from "node:path";
import { PhotoEntrance } from "@/components/photo-entrance";

const entranceImagePath = join(process.cwd(), "public", "assets", "entrance", "banquet-01.webp");

export default function Home() {
  return <PhotoEntrance imageAvailable={existsSync(entranceImagePath)} />;
}
