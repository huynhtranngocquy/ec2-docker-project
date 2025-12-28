/* pagination */
export interface IMeta {
  page: number;
  limit: number;
  total: number;
}

/* url params , query/search params */

/* type QueryValue = string | string[] | undefined;

export type PageProps<
  TParams extends Record<string, string | string[] | undefined> = {},
  TSearchParams extends Record<string, QueryValue> = {}
> = Readonly<{
  params: Promise<TParams>;
  searchParams: Promise<TSearchParams>;
}>;
 */

export interface UrlParamsProps {
  //   pathType?: string;
  //   productCode?: string;
}

export type PageProps<TSearchParams> = Readonly<{
  params: Promise<UrlParamsProps>;
  searchParams: Promise<TSearchParams>;
}>;
