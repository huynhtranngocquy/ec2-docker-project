import Products from "@/features/products";
import { PageProps } from "@/interfaces/ICommon";
import { GetProductsQuery } from "@/interfaces/IProduct";
export default async function ProductsPage({
  params,
  searchParams,
}: PageProps<GetProductsQuery>) {
  /* param handler , call API server side, redirect... */
  const urlParams = await params;
  const queryParams = await searchParams;
  return <Products searchParams={queryParams} />;
}
