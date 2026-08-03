import { existsSync } from "node:fs";
import { join } from "node:path";
import { PhotoEntrance } from "@/components/photo-entrance";

export default function LegacyPhotoEntry() {
  const photographPath = join(process.cwd(), "public", "assets", "entrance", "banquet-01.webp");

  return <PhotoEntrance imageAvailable={existsSync(photographPath)} />;
}
