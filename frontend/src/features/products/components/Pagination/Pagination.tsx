import { IMeta } from "@/interfaces/ICommon";
import Link from "next/link";

type QueryValue = string | number | boolean | string[] | undefined | null;

function buildQuery<T extends Record<string, QueryValue>>(
  searchParams: T,
  patch: Record<string, string>
): string {
  const params = new URLSearchParams();

  // giữ query hiện tại
  Object.entries(searchParams).forEach(([key, value]) => {
    if (value === undefined || value === null) return;

    if (Array.isArray(value)) {
      value.forEach((v) => params.append(key, String(v)));
      return;
    }

    params.set(key, String(value));
  });

  // override page / limit
  Object.entries(patch).forEach(([key, value]) => {
    params.set(key, value);
  });

  return params.toString();
}

type PaginationProps<T extends Record<string, QueryValue>> = {
  meta: IMeta;
  searchParams: T;
};
export default function Pagination<
  TSearchParams extends Record<string, QueryValue>
>({ searchParams, meta }: PaginationProps<TSearchParams>) {
  const totalPages = Math.max(1, Math.ceil(meta.total / meta.limit));
  const currentPage = Math.min(Math.max(1, meta.page), totalPages);

  const canPrev = currentPage > 1;
  const canNext = currentPage < totalPages;

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  const makeHref = (page: number) => {
    const q = buildQuery(searchParams, {
      page: String(page),
      limit: String(meta.limit),
    });
    return `${"/products"}?${q}`;
  };

  return (
    <div className="flex items-center gap-2 flex-wrap">
      {canPrev ? (
        <Link className="border px-3 py-1" href={makeHref(currentPage - 1)}>
          Prev
        </Link>
      ) : (
        <span className="border px-3 py-1 opacity-50 cursor-not-allowed">
          Prev
        </span>
      )}

      {pages.map((p) => (
        <Link
          key={p}
          href={makeHref(p)}
          className={`border px-3 py-1 ${
            p === currentPage ? "font-bold underline" : ""
          }`}
        >
          {p}
        </Link>
      ))}

      {canNext ? (
        <Link className="border px-3 py-1" href={makeHref(currentPage + 1)}>
          Next
        </Link>
      ) : (
        <span className="border px-3 py-1 opacity-50 cursor-not-allowed">
          Next
        </span>
      )}

      <span className="ml-2 text-sm opacity-70">
        Page {currentPage} / {totalPages} (Total: {meta.total})
      </span>
    </div>
  );
}
