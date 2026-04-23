"use client";

import {
  ShoppingBasket,
  Shirt,
  Footprints,
  Glasses,
  Briefcase,
  Venus,
  Hand,
} from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

function Categories() {
  const categories = [
    {
      name: "All",
      icon: <ShoppingBasket className="w-4 h-4" />,
      slug: "all",
    },
    {
      name: "T-shirts",
      icon: <Shirt className="w-4 h-4" />,
      slug: "t-shirts",
    },
    {
      name: "Shoes",
      icon: <Footprints className="w-4 h-4" />,
      slug: "shoes",
    },
    {
      name: "Accessories",
      icon: <Glasses className="w-4 h-4" />,
      slug: "accessories",
    },
    {
      name: "Bags",
      icon: <Briefcase className="w-4 h-4" />,
      slug: "bags",
    },
    {
      name: "Dresses",
      icon: <Venus className="w-4 h-4" />,
      slug: "dresses",
    },
    {
      name: "Jackets",
      icon: <Shirt className="w-4 h-4" />,
      slug: "jackets",
    },
    {
      name: "Gloves",
      icon: <Hand className="w-4 h-4" />,
      slug: "gloves",
    },
  ];

  const searchParams = useSearchParams();
  const router = useRouter();
  const getPathname = usePathname();

  const selectedCategory = searchParams.get("category");
  console.log(selectedCategory);
  console.log(getPathname);

  const handleChange = (value: string | null) => {
    const params = new URLSearchParams(searchParams);
    console.log(params.toString()); //category=electronics&page=2
    params.set("category", value || "");
    router.push(`${getPathname}?${params.toString()}`, { scroll: false });
  };

  return (
    <div className="grid gap-2 bg-gray-100 p-2 rounded-lg mb-4 text-sm grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8">
      {categories.map((category) => (
        <div
          key={category.name}
          onClick={() => handleChange(category.slug)}
          className={`flex items-center ${selectedCategory === category.slug ? "bg-gray-200" : "text-gray-500"} gap-2 mx-2 py-1 rounded-md justify-center cursor-pointer`}
        >
          {category.icon}
          <p>{category.name}</p>
        </div>
      ))}
    </div>
  );
}

export default Categories;
