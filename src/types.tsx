import z from "zod";

export type ProductType = {
  id: string | number;
  name: string;
  shortDescription: string;
  description: string;
  price: number;
  sizes: string[];
  colors: string[];
  //   images:{
  //     [key: string]: string;}},
  images: Record<string, string>;
};

export type ProductsType = ProductType[];

export type CartItemType = ProductType & {
  quantity: number;
  selectedSize: string;
  selectedColor: string;
};

export type CartItemsType = CartItemType[];

export const shippingFormSchema = z.object({
  name: z.string().min(1, { message: "Name is required" }),
  email: z.email().min(1, { message: "Email is required" }),
  phone: z
    .string()
    .min(7, { message: "Phone number must be between 7 and 10 digits" })
    .max(10, { message: "Phone number must be between 7 and 10 digits" })
    .regex(/^\d+$/, {
      message: "Phone number must only contain numbers",
    }),
  address: z.string().min(1, { message: "Address is required" }),
  city: z.string().min(1, { message: "Address is required" }),
});

export type ShippingFormInput = z.infer<typeof shippingFormSchema>;

export const paymentFormSchema = z.object({
  cartHolder: z.string().min(1, { message: "Cart holder is required" }),
  cartNumber: z
    .email()
    .min(16, { message: "Cart number must be at least 10 numbers" })
    .max(16, { message: "Cart number must be at most 16 numbers" }),
  expirationDate: z.string().regex(/^(0[1-9]|1[0-2])\/\d{2}$/, {
    message: "Expiration date must be in MM/YY format",
  }),
  cvv: z.string().min(3, "CVV is required!").max(3, "CVV is required!"),
});

export type PaymentFormInput = z.infer<typeof paymentFormSchema>;

export type CartStoreStateType = {
  cart: CartItemsType;
  hasHydrated: boolean;
};

export type CartStoreActionType = {
  addToCart: (product: CartItemType) => void;
  removeFromCart: (product: CartItemType) => void;
  clearCart: () => void;
};
