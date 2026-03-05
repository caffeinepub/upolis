import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface UserProfile {
    name: string;
    email?: string;
}
export interface Product {
    id: ProductId;
    name: string;
    description: string;
    sizes: Array<string>;
    discount?: number;
    category: string;
    price: number;
    images: Array<string>;
}
export interface UserOrder {
    total: number;
    paymentStatus: string;
    createdAt: Time;
    products: Array<CartItem>;
}
export type Time = bigint;
export interface WishlistItem {
    productId: ProductId;
    addedAt: Time;
}
export type ProductId = bigint;
export interface CartItem {
    size: string;
    productId: ProductId;
    quantity: bigint;
}
export interface Review {
    createdAt: Time;
    user: Principal;
    productId: ProductId;
    comment: string;
    rating: bigint;
}
export type UserCart = Array<CartItem>;
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addProduct(product: Product): Promise<ProductId>;
    addReview(productId: ProductId, rating: bigint, comment: string): Promise<void>;
    addToCart(productId: ProductId, quantity: bigint, size: string): Promise<void>;
    addToWishlist(productId: ProductId): Promise<void>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    clearCart(): Promise<void>;
    deleteProduct(productId: ProductId): Promise<void>;
    getAllOrders(): Promise<Array<[Principal, Array<UserOrder>]>>;
    getAllProducts(): Promise<Array<Product>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getCart(): Promise<UserCart>;
    getOrders(): Promise<Array<UserOrder>>;
    getProduct(productId: ProductId): Promise<Product>;
    getProductReviews(productId: ProductId): Promise<Array<Review>>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    getWishlist(): Promise<Array<WishlistItem>>;
    isCallerAdmin(): Promise<boolean>;
    placeOrder(paymentStatus: string): Promise<void>;
    removeFromCart(productId: ProductId, size: string): Promise<void>;
    removeFromWishlist(productId: ProductId): Promise<void>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    searchProductsByCategory(category: string): Promise<Array<Product>>;
    updateCartItem(productId: ProductId, quantity: bigint, size: string): Promise<void>;
    updateProduct(productId: ProductId, product: Product): Promise<void>;
}
