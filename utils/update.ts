import { getLatestRelease, UpdateRelease } from "@/utils/server_api";

/** 更新检查结果在本地缓存 6 小时，避免频繁请求服务端 */
const CHECK_INTERVAL = 6 * 60 * 60 * 1000;

const CHECK_STORAGE_KEY = "updateCheck";
const SKIPPED_VERSION_STORAGE_KEY = "updateSkippedVersion";

interface StoredUpdateCheck {
  checkedAt: number;
  latest: UpdateRelease | null;
}

/** 逐段比较版本号，a > b 返回 1，a < b 返回 -1，相等返回 0 */
export function compareVersions(a: string, b: string): number {
  const partsA = a.split(".").map((part) => Number.parseInt(part, 10) || 0);
  const partsB = b.split(".").map((part) => Number.parseInt(part, 10) || 0);
  const length = Math.max(partsA.length, partsB.length);

  for (let i = 0; i < length; i++) {
    const valueA = partsA[i] ?? 0;
    const valueB = partsB[i] ?? 0;
    if (valueA !== valueB) {
      return valueA > valueB ? 1 : -1;
    }
  }

  return 0;
}

async function getLatest(force: boolean): Promise<UpdateRelease | null> {
  const stored = (await browser.storage.local.get(CHECK_STORAGE_KEY))[
    CHECK_STORAGE_KEY
  ] as StoredUpdateCheck | undefined;

  if (!force && stored && Date.now() - stored.checkedAt < CHECK_INTERVAL) {
    return stored.latest;
  }

  try {
    const latest = await getLatestRelease();
    const check: StoredUpdateCheck = { checkedAt: Date.now(), latest };
    await browser.storage.local.set({ [CHECK_STORAGE_KEY]: check });
    return latest;
  } catch (e) {
    // 更新检查失败不影响正常使用，静默处理
    console.warn("Update check failed:", e);
    return null;
  }
}

/**
 * 检查是否有新版本，没有更新或已被忽略时返回 undefined
 */
export async function checkForUpdate(
  force = false,
): Promise<UpdateRelease | undefined> {
  const latest = await getLatest(force);
  if (!latest) {
    return undefined;
  }

  const currentVersion = browser.runtime.getManifest().version;
  if (compareVersions(latest.version, currentVersion) <= 0) {
    return undefined;
  }

  const skipped = (
    await browser.storage.local.get(SKIPPED_VERSION_STORAGE_KEY)
  )[SKIPPED_VERSION_STORAGE_KEY];
  if (skipped === latest.version) {
    return undefined;
  }

  return latest;
}

/** 忽略指定版本，之后不再提示该版本 */
export async function skipVersion(version: string): Promise<void> {
  await browser.storage.local.set({ [SKIPPED_VERSION_STORAGE_KEY]: version });
}
