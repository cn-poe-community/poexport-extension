<script setup lang="ts">
import { ref } from "vue";
import { Button } from "@/components/ui/button";

const LANCZOU_URL = "https://wwph.lanzout.com/b02vcj9hg";
const LANCZOU_PASSWORD = "1234";
const GITHUB_URL =
  "https://github.com/cn-poe-community/poexport-extension/releases";

const copied = ref(false);

function openUrl(url: string) {
  browser.tabs.create({ url });
}

async function copyPassword() {
  try {
    await navigator.clipboard.writeText(LANCZOU_PASSWORD);
    copied.value = true;
    setTimeout(() => {
      copied.value = false;
    }, 1500);
  } catch (e) {
    console.warn("Clipboard write failed:", e);
  }
}
</script>

<template>
  <div class="flex h-screen w-full flex-col gap-3 p-4">
    <div>
      <h1 class="text-base font-semibold">获取新版本</h1>
      <p class="mt-1 text-sm text-muted-foreground">
        请从以下任一渠道下载最新版本，下载后按浏览器提示重新加载扩展。
      </p>
    </div>

    <div class="rounded border border-border p-3">
      <div class="text-sm font-medium">蓝奏云</div>
      <div class="mt-1 break-all text-xs text-muted-foreground">
        {{ LANCZOU_URL }} 密码：{{ LANCZOU_PASSWORD }}
      </div>
      <div class="mt-2 flex items-center gap-2">
        <Button size="sm" @click="openUrl(LANCZOU_URL)">打开</Button>
        <Button size="sm" variant="outline" @click="copyPassword">
          {{ copied ? "已复制" : "复制密码" }}
        </Button>
      </div>
    </div>

    <div class="rounded border border-border p-3">
      <div class="text-sm font-medium">GitHub</div>
      <div class="mt-1 break-all text-xs text-muted-foreground">
        {{ GITHUB_URL }}
      </div>
      <div class="mt-2">
        <Button size="sm" @click="openUrl(GITHUB_URL)">打开</Button>
      </div>
    </div>
  </div>
</template>
