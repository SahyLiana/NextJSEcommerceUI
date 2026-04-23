"use client";

import { useSearchParams, usePathname } from "next/navigation";
import { useRouter } from "next/navigation";

function Filter() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const getPathname = usePathname();

  const handleChange = (value: string | null) => {
    const params = new URLSearchParams(searchParams);
    console.log(params.toString()); //category=electronics&page=2
    params.set("sort", value || "");
    router.push(`${getPathname}?${params.toString()}`, { scroll: false });
  };
  return (
    <div className="flex items-center justify-end gap-2 text-sm text-gray-500 my-6">
      <span>Sort by:</span>
      <select
        name="sort"
        onChange={(e) => handleChange(e.target.value)}
        id="sort"
        className="ring-1 ring-gray-200 shadow-md p-1 rounded-sm"
      >
        <option value="newest">Newest</option>
        <option value="oldest">Oldest</option>
        <option value="asc">Price: Low to High</option>
        <option value="desc">Pice: High to Low</option>
      </select>
    </div>
  );
}

export default Filter;
