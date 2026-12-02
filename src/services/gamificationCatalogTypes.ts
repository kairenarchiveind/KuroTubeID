import { ShopItemDoc } from '../types';

export interface CheckInDayReward {
  day: number;
  coins: number;
  exp: number;
  bonusItemId?: string;
  bonusQuantity?: number;
  label: string;
  labelId: string;
}

export type ShopItemMap = Map<string, ShopItemDoc>;
