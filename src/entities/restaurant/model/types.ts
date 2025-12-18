import { PriceLevel } from "@/shared/model/types";

export interface Restaurant {
  id: number;
  name: string;
  cuisine: string;
  deliveryTime: string;
  priceLevel: PriceLevel;
  image: string;
}

export interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
}

export interface RestaurantMenu {
  name: string;
  cuisine: string;
  deliveryTime: string;
  priceLevel: PriceLevel;
  menu: Record<string, MenuItem[]>;
}