import { PriceLevel } from "../model/types";

export const renderPriceLevel = (priceLevel: PriceLevel): string => {
  return '₽'.repeat(priceLevel);
};