import type { TradingItem } from "./trade.js";

export interface CustomItem {
  isText: boolean;
  isJSON: boolean;
  json?: TradingItem;
  text?: string;
}

export interface CustomData {
  items: CustomItem[];
  jewels: { [index: number]: number };
}
