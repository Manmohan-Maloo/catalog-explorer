import { useCartStore } from "@/stores/cartStore";
import { getSalePrice } from "@/lib/utils";

export function useCart() {
  const items = useCartStore((s) => s.items);
  const addItem = useCartStore((s) => s.addItem);
  const removeItem = useCartStore((s) => s.removeItem);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const clearCart = useCartStore((s) => s.clearCart);

  const itemCount = items.reduce((sum, i) => sum + i.quantity, 0);
  const subtotal = items.reduce(
    (sum, i) => sum + getSalePrice(i.price, i.discountPercentage) * i.quantity,
    0
  );
  const originalTotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const savings = originalTotal - subtotal;

  return {
    items,
    itemCount,
    subtotal,
    originalTotal,
    savings,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
  };
}
