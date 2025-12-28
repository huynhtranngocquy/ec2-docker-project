import { GetOptions } from "@/interfaces/IRequest";
import axios from "axios";

const isServer = typeof window === "undefined";

// Browser (CSR): gọi relative để đi qua nginx rewrite (/api -> backend)
// Server (SSR): gọi thẳng backend trong docker network (absolute)

// const baseURL = isServer
//   ? `${process.env.NEXT_PUBLIC_API_URL}/${process.env.NEXT_PUBLIC_API_VERSION}`
//   : "/api/v1";

const api = axios.create({
  baseURL: `${process.env.NEXT_PUBLIC_API_URL}/${process.env.NEXT_PUBLIC_API_VERSION}`,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true,
});

export const get = async <TResponse, TParams = Record<string, any>>(
  url: string,
  options?: GetOptions<TParams>
): Promise<TResponse> => {
  const response = await api.get<TResponse>(url, {
    params: options?.params,
    ...options?.config,
  });

  return response.data;
};
