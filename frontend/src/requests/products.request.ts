import { IMeta } from "@/interfaces/ICommon";
import { GetProductQuery, IProduct } from "@/interfaces/IProduct";
import { get } from "@/utils/api";

export type ApiResponse<T> = {
  data: T;
  meta?: IMeta;
};

export const getAllProductsRequest = (params?: GetProductQuery) =>
  get<ApiResponse<IProduct[]>, GetProductQuery>("/products", {
    params,
  });

export const getProductByIdRequest = (id: number) =>
  get<ApiResponse<IProduct>>(`/products/${id}`);
