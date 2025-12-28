import type { AxiosRequestConfig } from "axios";

export type GetOptions<TParams = unknown> = {
  params?: TParams; // query params
  config?: AxiosRequestConfig; // axios config mở rộng (headers, signal, etc.)
};
