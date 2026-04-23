"use client";

import useCartStore from "@/stores/cartStore";
import { ShoppingCart } from "lucide-react";
import Link from "next/link";

function ShoppingCartIcon() {
  const { cart, hasHydrated } = useCartStore();

  if (!hasHydrated) {
    return null;
  }

  return (
    <Link href={"/cart"} className="relative">
      <ShoppingCart className="w-4 h-4  text-gray-600" />
      <span className="absolute -top-3 -right-3 bg-amber-400  font-medium text-gray-600 z-10 w-4 h-4 flex items-center justify-center rounded-full">
        {cart.reduce((total, item) => total + item.quantity, 0)}
      </span>
    </Link>
  );
}

export default ShoppingCartIcon;
