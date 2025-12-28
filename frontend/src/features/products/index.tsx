import { GetProductsQuery } from "@/interfaces/IProduct";
import { getAllProductsRequest } from "@/requests";
import Pagination from "./components/Pagination/Pagination";

type ProducsProps = {
  searchParams: GetProductsQuery;
};

export default async function Products({ searchParams }: ProducsProps) {
  let products = null;
  let meta = null;
  const { limit = 10, page = 1 } = searchParams;
  const res = await getAllProductsRequest({
    page,
    limit,
  });
  products = res.data;
  meta = res.meta;

  return (
    <main>
      <ul className="space-y-3">
        {products.map((p) => (
          <li
            key={p.id}
            className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm transition hover:shadow"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="truncate text-base font-semibold text-gray-900">
                  {p.name}
                </p>

                <div className="mt-2 flex flex-wrap items-center gap-2 text-xs">
                  <span className="rounded-full bg-gray-100 px-2 py-1 text-gray-700">
                    Brand: <span className="font-medium">{p.brand}</span>
                  </span>

                  <span className="rounded-full bg-gray-100 px-2 py-1 text-gray-700">
                    Category: <span className="font-medium">{p.category}</span>
                  </span>

                  <span
                    className={`rounded-full px-2 py-1 font-medium ${
                      p.status === "active"
                        ? "bg-green-100 text-green-700"
                        : "bg-gray-200 text-gray-700"
                    }`}
                  >
                    {p.status}
                  </span>
                </div>

                <p className="mt-3 text-sm text-gray-600">
                  Created:{" "}
                  <span className="font-medium text-gray-800">
                    {new Date(p.createdAt).toLocaleDateString("vi-VN", {
                      timeZone: "Asia/Ho_Chi_Minh",
                      weekday: "long",
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </span>
                </p>
              </div>

              <div className="shrink-0 text-right">
                <p className="text-lg font-bold text-blue-600">
                  {p.price} <span className="text-sm">{p.currency}</span>
                </p>
                <p className="mt-1 text-xs text-gray-500">ID: {p.id}</p>
              </div>
            </div>
          </li>
        ))}
      </ul>
      <div className="my-3 flex justify-center">
        {meta && <Pagination searchParams={searchParams} meta={meta} />}
      </div>
    </main>
  );
}
