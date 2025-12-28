export enum EnumProductStatus {
  ACTIVE = "active",
  INACTIVE = "inactive",
}

export interface IProduct {
  id: number;
  name: string;
  brand: string;
  price: number;
  currency: string;
  category: string;
  status: EnumProductStatus;
  createdAt: string; // * ISO date string
}

export type GetProductsQuery = {
  page?: number;
  limit?: number;
};
