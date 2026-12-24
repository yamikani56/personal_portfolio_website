import { rm } from "node:fs/promises";

await rm("dist/music", { recursive: true, force: true });
