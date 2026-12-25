import { rm } from "node:fs/promises";

await rm("dist/music", { recursive: true, force: true });
await rm("dist/Yamikani-Mnenula-CV.pdf", { force: true });
