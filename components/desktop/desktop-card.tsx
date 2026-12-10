"use client";

import { useEffect, useState } from "react";
import { Monitor, RefreshCw } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  getDesktopBridge,
  type DesktopInfo,
  type DesktopRelease,
} from "@/lib/desktop/bridge";

function isNewerVersion(latest: string, current: string): boolean {
  const parse = (value: string) =>
    value.split(".").map((part) => Number.parseInt(part.replace(/\D/g, ""), 10) || 0);
  const next = parse(latest);
  const now = parse(current);

  for (let index = 0; index < Math.max(next.length, now.length); index += 1) {
    const left = next[index] ?? 0;
    const right = now[index] ?? 0;
    if (left !== right) return left > right;
  }
  return false;
}

const PLATFORM_LABELS: Record<string, string> = {
  darwin: "macOS",
  win32: "Windows",
  linux: "Linux",
};

/**
 * 只在桌面壳里渲染：显示版本并提供手动检查更新（不做静默自动更新）。
 */
export function DesktopCard() {
  const [info, setInfo] = useState<DesktopInfo | null>(null);
  const [checking, setChecking] = useState(false);

  useEffect(() => {
    const bridge = getDesktopBridge();
    if (!bridge) return;
    let cancelled = false;
    bridge
      .info()
      .then((value) => {
        if (!cancelled && value) setInfo(value);
      })
      .catch(() => {
        // 桌面信息只是展示，失败就不显示。
      });
    return () => {
      cancelled = true;
    };
  }, []);

  if (!info) return null;

  const bridge = getDesktopBridge();
  if (!bridge) return null;

  const handleCheck = async () => {
    setChecking(true);
    try {
      const release: DesktopRelease | null = await bridge.latestRelease();
      if (!release) {
        toast.error("暂时无法检查更新，请直接访问 GitHub Releases。");
        return;
      }
      if (isNewerVersion(release.tag, info.version)) {
        toast.info(`发现新版本 v${release.tag}，正在打开下载页。`);
        await bridge.openExternal(release.url);
      } else {
        toast.success("已是最新版本。");
      }
    } finally {
      setChecking(false);
    }
  };

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border p-3 text-sm">
      <span className="inline-flex items-center gap-2">
        <Monitor className="size-4" />
        桌面版
        <Badge variant="outline" className="font-normal">
          v{info.version}
        </Badge>
        <span className="text-xs text-muted-foreground">
          {PLATFORM_LABELS[info.platform] ?? info.platform} · Electron {info.electron}
        </span>
      </span>
      <Button variant="outline" size="sm" onClick={handleCheck} disabled={checking}>
        <RefreshCw className={checking ? "animate-spin" : undefined} />
        检查更新
      </Button>
    </div>
  );
}
