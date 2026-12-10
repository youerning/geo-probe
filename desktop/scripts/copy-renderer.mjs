import { cpSync, existsSync, rmSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const desktopDir = path.resolve(here, "..");
const source = path.resolve(desktopDir, "..", "out");
const target = path.join(desktopDir, "renderer");

if (!existsSync(path.join(source, "index.html"))) {
  console.error(
    `[desktop] 没有找到静态导出目录 ${source}。请先在仓库根目录运行 pnpm build。`,
  );
  process.exit(1);
}

rmSync(target, { recursive: true, force: true });
cpSync(source, target, { recursive: true });
console.log(`[desktop] 已复制 ${source} -> ${target}`);
