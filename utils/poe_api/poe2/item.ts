export interface Property {
  displayMode: number;
  name: string;
  type?: number;
  values: [string, number][];
}

export interface Requirement {
  displayMode: number;
  name: string;
  suffix?: string;
  type: number;
  values: [string, number][];
}

export interface Socket {
  group: number;
  item?: string;
  type: string;
}

export interface GrantedSkill {
  displayMode: number;
  icon: string;
  name: string;
  values: [string, number][];
}

export interface Modifier {
  description: string;
  flags?: ModifierFlags;
}

export interface ModifierFlags {
  desecrated?: boolean;
  crafted?: boolean;
}

export interface Item {
  baseType: string;
  /**
   * 羁绊词缀
   * 仅限：部分增幅器
   */
  bondedMods?: string[];
  /**
   * 已腐化
   */
  corrupted?: boolean;
  /**
   * 工艺词缀
   */
  craftedMods?: string[];
  /**
   * 已亵渎
   */
  desecrated?: boolean;
  /**
   * 亵渎词缀
   */
  desecratedMods?: string[];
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
  /**
   * 分裂词缀
   */
  fracturedMods?: string[];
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
   * 可堆叠数量
   * 仅限：部分通货，在本项目中仅限增幅器
   */
  maxStackSize?: number;
  /**
   * 已二次腐化（0.4赛季内容，也称为培育，仅限传奇）
   */
  mutated?: boolean;
  /**
   * 二次腐化词缀
   */
  mutatedMods?: string[];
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
  runeMods?: string[];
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
  /**
   * 堆叠数量
   * 仅限：部分通货，在本项目中仅限增幅器
   */
  stackSize?: number;
  typeLine: string;
  /**
   * 不可修改
   * 仅限：石拳
   */
  unmodifiable?: boolean;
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

export interface GemTab {
  name: string | null;
  pages: unknown;
}

/**
 * 宝石/技能。
 *
 * 宝石和技能虽然概念上泾渭分明，但是在API数据中并没有严格区分。
 */
export interface Gem extends Item {
  gemBackground?: string;
  /**
   * 仅限：技能宝石
   */
  gemSkill?: string;
  gemSockets?: string[];
  gemTabs: GemTab[];
  /**
   * 特例：部分辅助宝石最多分3级
   */
  iconTierText?: string;
  lockedToAccount?: boolean;
  /**
   * 只有部分辅助宝石不包含该字段
   */
  secDescrText?: string;
  support: boolean;
  /**
   * 仅限辅助宝石
   */
  supportGemRequirements?: Requirement[];
  weaponRequirements?: Requirement[];
  /**
   * 伙伴额外属性
   * 仅限伙伴宝石
   */
  tamedBeastProperties?: unknown;
}

/**
 * 非辅助技能的宝石/技能。
 */
export interface NonSupportGem extends Gem {
  gemSkill: string;
  socketedItems?: Gem[];
}
