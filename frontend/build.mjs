import { copyFile, mkdir } from "node:fs/promises";
await mkdir("dist", { recursive: true });
await copyFile("../template/index.html", "dist/index.html");
for (const asset of ["watch.js", "store.js", "style.css"]) {
  await copyFile("src/" + asset, "dist/" + asset);
}
