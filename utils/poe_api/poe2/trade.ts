import type { ModifierFlags, Property, Requirement, Socket } from "./item.js";

export interface ModifierMetadata {
  level?: number;
  // 目前数据不规范，可能是字符串，也可能是数字
  magnitudes: unknown[];
  name?: string;
  tier?: string;
}

export interface Modifier {
  description: string;
  domain: string;
  flags?: ModifierFlags;
  hash: string;
  mods?: ModifierMetadata[];
}

export interface GrantedSkill {
  displayMode: number;
  domain?: string;
  hash?: string;
  icon: string;
  name: string;
  values: [string, number][];
}

export interface TradingItem {
  baseType: string;
  bondedMods?: string[];
  /**
   * 已腐化
   */
  corrupted?: boolean;
  /**
   * 已亵渎
   */
  desecrated?: boolean;
  /**
   * 物品说明
   * 仅限：药剂
   */
  descrText?: string;
  /**
   * 已双瓦
   */
  doubleCorrupted?: boolean;
  /**
   * 已复制
   */
  duplicated?: boolean;

  /**
   * 腐化词缀，涂油词缀
   */
  enchantMods?: string[];
  /**
   * 外延词缀
   */
  explicitMods?: Modifier[];
  /**
   * 扩展信息
   * 仅限：部分商店物品
   */
  extended?: unknown;
  flavourText?: string[];
  /**
   * 已分裂
   */
  fractured?: boolean;
  frameType: number;
  frameTypeId: string;
  /**
   * 武器自带技能
   * 仅限：部分武器
   */
  grantedSkills?: GrantedSkill[];
  h: number;
  /**
   * 例外：辅助宝石
   */
  id?: string;
  identified: boolean;
  icon: string;
  ilvl: number;
  /**
   * 基底词缀
   */
  implicitMods?: Modifier[];
  /**
   * 装备位置
   * 仅限：角色穿戴着的装备（不包含插槽物品）
   * 例外：宝石的该字段值为`null`而非`undefined`
   */
  inventoryId?: string | null;
  /**
   * 烫金传奇
   */
  isRelic?: boolean;
  league: string;
  /**
   * 已二次腐化（0.4赛季内容，也称为培育，仅限传奇）
   */
  mutated?: boolean;
  name: string;
  /**
   * 备注
   * 仅限：交易物品
   */
  note?: string;
  properties: Property[];
  /**
   * 稀有度
   * 仅限：有稀有度的物品，包括装备、珠宝
   */
  rarity?: string;
  realm: string;
  requirements?: Requirement[];
  /**
   * 符文词缀
   */
  runeMods?: Modifier[];
  /**
   * 圣化物品
   */
  sanctified?: boolean;
  /**
   * 所在插槽序号
   * 仅限：已插入物品，包括宝石、增幅器
   */
  socket?: number;
  socketedIcon?: string;
  socketedItems?: unknown[];
  sockets?: Socket[];
  typeLine: string;
  /**
   * 功能词缀
   * 仅限：咒符
   */
  utilityMods?: string[];
  verified: boolean;
  w: number;
  /**
   * 例外：宝石的该字段为`null`而非`undefined`
   */
  x?: number | null;
  /**
   * 例外：宝石的该字段为`null`而非`undefined`
   */
  y?: number | null;
}

export interface ItemDetail {
  id: string;
  item: TradingItem;
  listing: unknown;
}

export interface FetchResult {
  result: ItemDetail[];
}
