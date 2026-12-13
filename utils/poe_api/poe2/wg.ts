import type { Item, NonSupportGem } from "./item.js";

export interface Result {
  error_code: number;
  error_message: string;
}

export interface Role {
  account_name: string;
  area: number;
  class_id: number;
  class_name: string;
  created_time: string;
  icon: string;
  last_login_time: string;
  league_id: string;
  level: number;
  name: string;
  openid: string;
  /**
   * 当前进度
   */
  phrase: string;
  role_id: string;
  season_game_duration: string;
  total_game_duration: string;
}

export interface TalentTree {
  hashes: number[];
  jewel_data: unknown;
  quest_stats: string[];
  skill_overrides: { [key: number]: SkillOverride | null };
  specialisations: Specialisations;
}

export interface SkillOverride {
  id: string;
  name: string;
  icon: string;
  stats: string[];
  grantedIntelligence?: number;
  grantedStrength?: number;
  grantedDexterity?: number;
}

export interface Specialisations {
  set1?: number[];
  set2?: number[];
}

export interface JewelDetail {
  socket_id: string;
  socket_name: string;
  jewel: Jewel;
}

interface Jewel {
  id: string;
  display_name: string;
  mod_values: {
    type: number;
    id: string;
    values: number[];
  }[];
  mod_descriptions: {
    type: number;
    values: string[];
    values_formats: {
      des: string;
    }[];
  }[];
  name: string;

  rarity: number;
}

export interface GetEquipmentsResult {
  result: Result;
  equipments: Item[];
}

export interface GetRoleInfoResult {
  result: Result;
  nick_name: string;
  role: Role;
  share_code: string;
}

export interface GetSkillsResult {
  result: Result;
  skills: NonSupportGem[];
}

export interface GetTalentTreeResult {
  result: Result;
  talent_tree: TalentTree;
}

export interface GetJewelsResult {
  result: Result;
  jewel_data: string;
}
