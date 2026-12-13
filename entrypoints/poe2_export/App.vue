<script setup lang="ts">
import { computed, ref } from "vue";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { sendMessage } from "@/utils/messaging";
import {
  getEquipments,
  getJewels,
  getRoleInfo,
  getSkills,
  getTalentTree,
} from "@/utils/poe_api/poe2_wg";
import { transformTypes } from "@/utils/poe_api/poe2";
import type { CustomItems } from "../wg_items/App.vue";

const SHARE_LINK_PREFIX = "https://www.wegame.com.cn/helper/poe2/#/share/";
const SHARE_CODE_PATTERN = /\/share\/([^/?#]+)/;

const url = ref("");
const code = ref("");
const error = ref("");
const loading = ref(false);
const copied = ref(false);
const useCustomItems = ref(true);

function toShareLink(input: string): string | undefined {
  const value = input.trim();
  if (!value) {
    return undefined;
  }

  // 只输入了分享码时，使用官方链接前缀拼接
  if (!value.includes("://")) {
    return SHARE_LINK_PREFIX + value;
  }

  return value;
}

function extractShareCode(link: string): string | undefined {
  const matched = SHARE_CODE_PATTERN.exec(link);
  if (matched) {
    return decodeURIComponent(matched[1]);
  }
  return undefined;
}

const shareCode = computed(() => {
  const link = toShareLink(url.value);
  return link ? extractShareCode(link) : undefined;
});
const canExport = computed(
  () => !loading.value && shareCode.value !== undefined,
);
const canCopy = computed(() => code.value.length > 0);
const canManageCustomItems = computed(
  () => !loading.value && shareCode.value !== undefined,
);

async function loadCustomData(
  shareCode: string,
): Promise<transformTypes.CustomData | undefined> {
  const storageKey = `customItems:${shareCode}`;
  const result = await browser.storage.local.get(storageKey);
  const customItems = result[storageKey] as CustomItems | undefined;
  if (!customItems) {
    return undefined;
  }

  const customData: transformTypes.CustomData = {
    items: [],
    jewels: {},
  };

  // 只收集被插槽引用的物品，按插槽序号升序排列；jewels 仅保留字段以兼容接口
  const socketIndexes = Object.keys(customItems.socketedItems)
    .map(Number)
    .sort((a, b) => a - b);

  for (const socketIndex of socketIndexes) {
    const itemIndex = customItems.socketedItems[socketIndex];
    if (itemIndex === null || itemIndex === undefined) {
      continue;
    }

    const value = customItems.items[itemIndex];
    if (!value) {
      continue;
    }

    const item: transformTypes.CustomItem = {
      isText: value.isText,
      isJSON: value.isJSON,
    };

    if (item.isJSON) {
      item.json = JSON.parse(value.data);
    } else if (item.isText) {
      item.text = value.data;
    }

    customData.items.push(item);
  }

  return customData;
}

async function handleCustomItemsClick() {
  const shareCodeValue = shareCode.value;
  if (!shareCodeValue) {
    return;
  }

  await sendMessage("manageWgItems", { shareCode: shareCodeValue });
}

async function copyCode() {
  if (!code.value) {
    return;
  }

  try {
    await navigator.clipboard.writeText(code.value);
    copied.value = true;
    setTimeout(() => {
      copied.value = false;
    }, 1500);
  } catch (e) {
    console.warn("Clipboard write failed:", e);
  }
}

async function handleExport() {
  const shareCodeValue = shareCode.value;
  if (!shareCodeValue) {
    return;
  }

  loading.value = true;
  error.value = "";
  code.value = "";

  try {
    const roleInfo = await getRoleInfo(shareCodeValue);
    const roleId = roleInfo.role.role_id;

    const [equipments, jewels, skills, talentTree] = await Promise.all([
      getEquipments(roleId, shareCodeValue),
      getJewels(roleId, shareCodeValue),
      getSkills(roleId, shareCodeValue),
      getTalentTree(roleId, shareCodeValue),
    ]);

    const customData = useCustomItems.value
      ? await loadCustomData(shareCodeValue)
      : undefined;

    code.value = await sendMessage("createPOE2Build", {
      equipments: JSON.stringify(equipments),
      jewels: JSON.stringify(jewels),
      roleInfo: JSON.stringify(roleInfo),
      skills: JSON.stringify(skills),
      talentTree: JSON.stringify(talentTree),
      customData: customData ? JSON.stringify(customData) : undefined,
    });

    await copyCode();
  } catch (err: any) {
    error.value = err?.message ?? String(err);
  } finally {
    loading.value = false;
  }
}
</script>

<template>
  <div class="flex h-screen w-full flex-col gap-3 p-4">
    <div>
      <h1 class="text-base font-semibold">POE2 导出</h1>
      <p class="mt-1 text-sm text-muted-foreground">
        粘贴 WeGame 流放之路 2 的角色分享链接、分享码或排行榜链接，即可导出 POB
        代码。
      </p>
    </div>

    <input
      v-model="url"
      type="text"
      class="w-full rounded border border-input bg-background px-2 py-1.5 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-ring"
      placeholder="https://www.wegame.com.cn/helper/poe2/#/share/分享码"
      :disabled="loading"
      @keyup.enter="handleExport"
    />

    <div class="flex items-center gap-2">
      <Button @click="handleExport" :disabled="!canExport">
        {{ loading ? "导出中..." : "导出" }}
      </Button>
      <Button variant="outline" @click="copyCode" :disabled="!canCopy">
        {{ copied ? "已复制" : "复制" }}
      </Button>
      <Button
        variant="outline"
        @click="handleCustomItemsClick"
        :disabled="!canManageCustomItems"
      >
        自定义物品
      </Button>
      <label
        class="ml-auto flex items-center gap-1.5 text-sm text-muted-foreground"
      >
        <input
          type="checkbox"
          v-model="useCustomItems"
          :disabled="loading"
          class="size-4 accent-primary"
        />
        使用自定义物品
      </label>
    </div>

    <div class="flex items-center gap-2 text-xs">
      <span v-if="shareCode" class="text-muted-foreground">
        分享码：{{ shareCode }}
      </span>
      <span v-else-if="url.trim()" class="text-destructive">
        无法识别分享码，请检查链接或分享码
      </span>
    </div>

    <Textarea
      v-model="code"
      readonly
      class="min-h-0 flex-1 resize-none overflow-y-auto break-all"
      placeholder="导出的 POB 代码将在此显示..."
    />

    <div v-if="error" class="text-sm text-destructive whitespace-pre-wrap">
      {{ error }}
    </div>
  </div>
</template>
