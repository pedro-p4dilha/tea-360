import { AutismIdCard, CartItem, DigitalAutismProfile, Order, OrderStatus, Product, ShippingAddress, ShippingRequest } from "../types";
import { mockOrders, mockProducts } from "../data/mockData";

export const storage = {
  get<T>(key: string, fallback: T): T {
    try {
      const raw = localStorage.getItem(key);
      return raw ? (JSON.parse(raw) as T) : fallback;
    } catch {
      return fallback;
    }
  },
  set<T>(key: string, value: T) {
    localStorage.setItem(key, JSON.stringify(value));
  },
  remove(key: string) {
    localStorage.removeItem(key);
  },
  append<T>(key: string, value: T) {
    const list = this.get<T[]>(key, []);
    this.set(key, [...list, value]);
  },
};

export const getFromStorage = storage.get.bind(storage);
export const saveToStorage = storage.set.bind(storage);
export const appendToStorageArray = storage.append.bind(storage);
export const clearSession = () => storage.remove(keys.session);

export const keys = {
  session: "tea360.session",
  family: "tea360.family",
  assessment: "tea360.assessment",
  products: "tea360.products",
  cart: "tea360.cart",
  orders: "tea360.orders",
  tasks: "tea360.tasks",
  appointments: "tea360.appointments",
  weekly: "tea360.weekly",
  posts: "tea360.posts",
  digitalId: "tea360.digitalId",
  companySupportIntents: "tea360.companySupportIntents",
  shippingRequests: "tea360.shippingRequests",
  familyContactRequests: "tea360.familyContactRequests",
  ebookDownloads: "tea360.ebookDownloads",
  companyProfile: "tea360.companyProfile",
  autismIdCard: "tea360.autismIdCard",
  digitalAutismProfile: "tea360.digitalAutismProfile",
};

export function getProducts() {
  const products = storage.get<Product[]>(keys.products, []);
  if (products.length) return products;
  storage.set(keys.products, mockProducts);
  return mockProducts;
}

export function saveProducts(products: Product[]) {
  storage.set(keys.products, products);
}

export function addProduct(product: Product) {
  saveProducts([product, ...getProducts()]);
}

export function updateProduct(productId: string, patch: Partial<Product>) {
  saveProducts(getProducts().map((product) => product.id === productId ? { ...product, ...patch, updatedAt: new Date().toISOString() } : product));
}

export function deleteProduct(productId: string) {
  saveProducts(getProducts().filter((product) => product.id !== productId));
}

export function updateProductStock(productId: string, stock: number) {
  const nextStock = Math.max(0, stock);
  updateProduct(productId, { stock: nextStock, status: nextStock <= 0 ? "sem_estoque" : undefined });
}

export function getCart() {
  return storage.get<CartItem[]>(keys.cart, []);
}

export function saveCart(cart: CartItem[]) {
  storage.set(keys.cart, cart);
}

export function addToCart(productId: string, quantity = 1) {
  const cart = getCart();
  const existing = cart.find((item) => item.productId === productId);
  saveCart(existing ? cart.map((item) => item.productId === productId ? { ...item, quantity: item.quantity + quantity } : item) : [...cart, { productId, quantity }]);
}

export function removeFromCart(productId: string) {
  saveCart(getCart().filter((item) => item.productId !== productId));
}

export function updateCartQuantity(productId: string, quantity: number) {
  if (quantity <= 0) removeFromCart(productId);
  else saveCart(getCart().map((item) => item.productId === productId ? { ...item, quantity } : item));
}

export function clearCart() {
  storage.remove(keys.cart);
}

export function getOrders() {
  const orders = storage.get<Order[]>(keys.orders, []);
  if (orders.length) return orders;
  storage.set(keys.orders, mockOrders);
  return mockOrders;
}

export function createOrder(address: ShippingAddress, paymentMethod: Order["paymentMethod"], familyName: string) {
  const products = getProducts();
  const cart = getCart();
  const grouped = new Map<string, Order>();
  cart.forEach((cartItem) => {
    const product = products.find((item) => item.id === cartItem.productId);
    if (!product) return;
    const price = product.promotionalPrice || product.price;
    const orderItem = { productId: product.id, productName: product.name, quantity: cartItem.quantity, unitPrice: price, total: price * cartItem.quantity };
    const current = grouped.get(product.companyId);
    if (current) {
      current.items.push(orderItem);
      current.subtotal += orderItem.total;
      current.total += orderItem.total;
    } else {
      grouped.set(product.companyId, {
        id: `PED-${Date.now()}-${grouped.size + 1}`,
        familyId: "family-demo",
        familyName,
        companyId: product.companyId,
        companyName: product.companyName,
        items: [orderItem],
        subtotal: orderItem.total,
        total: orderItem.total,
        shippingAddress: address,
        paymentMethod,
        status: "Pedido recebido",
        createdAt: new Date().toISOString(),
      });
    }
  });
  const newOrders = [...grouped.values()];
  storage.set(keys.orders, [...newOrders, ...getOrders()]);
  cart.forEach((cartItem) => {
    const product = products.find((item) => item.id === cartItem.productId);
    if (product) updateProductStock(product.id, product.stock - cartItem.quantity);
  });
  clearCart();
  return newOrders;
}

export function getFamilyOrders() {
  return getOrders();
}

export function getCompanyOrders(companyId = "empresa-demo") {
  return getOrders().filter((order) => order.companyId === companyId);
}

export function updateOrderStatus(orderId: string, status: OrderStatus) {
  storage.set(keys.orders, getOrders().map((order) => order.id === orderId ? { ...order, status } : order));
}

export function generateCardNumber() {
  return "TEA360-000123";
}

export function getAutismIdCard(): AutismIdCard | null {
  return storage.get<AutismIdCard | null>(keys.autismIdCard, null);
}

export function saveAutismIdCard(card: AutismIdCard) {
  storage.set(keys.autismIdCard, card);
}

export function getDigitalAutismProfile(): DigitalAutismProfile | null {
  return storage.get<DigitalAutismProfile | null>(keys.digitalAutismProfile, null);
}

export function saveDigitalAutismProfile(profile: DigitalAutismProfile) {
  storage.set(keys.digitalAutismProfile, profile);
}

export function getShippingRequests() {
  return storage.get<ShippingRequest[]>(keys.shippingRequests, []);
}

export function addShippingRequest(request: ShippingRequest) {
  storage.append(keys.shippingRequests, request);
}
