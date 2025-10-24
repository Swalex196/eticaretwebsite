export enum Theme {
  Light = 'light',
  Dark = 'dark',
}

// FIX: Added missing Page type to define possible page states for navigation.
export type Page = 'login' | 'register' | 'home' | 'product_detail' | 'corporate_dashboard' | 'forgot_password';

export interface Review {
  id: number;
  author: string;
  rating: number;
  comment: string;
  date: string;
  status: 'pending' | 'approved';
}

export interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
  imageUrls: string[];
  stock: number;
  reviews: Review[];
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Cart {
  userId: number;
  userName: string;
  items: CartItem[];
}

export interface Purchase {
  orderId: string;
  productName: string;
  purchaseDate: string;
  amount: number;
}

export interface User {
  id: number;
  name: string;
  email: string;
  role: 'customer' | 'corporate';
  phoneNumber: string;
  avatarUrl: string;
  registrationDate: string;
  totalSpent: number;
  totalOrders: number;
  returnRequests: number;
  purchaseHistory: Purchase[];
}

export interface ReturnRequest {
    id: number;
    customerName: string;
    orderId: string;
    productName: string;
    reason: string;
    status: 'pending' | 'approved' | 'rejected';
}

export interface Transaction {
    date: string;
    totalRevenue: number;
    totalCost: number;
}

export enum PaymentMethod {
    CreditCard = "Kredi / Banka Kartı",
    EFT = "EFT / Havale",
    CashOnDelivery = "Kapıda Ödeme"
}

export interface CreditCardDetails {
    cardNumber: string;
    cardHolder: string;
    expiryDate: string;
    cvv: string;
}

export interface EFTDetails {
    iban: string;
}

export interface AddressDetails {
    addressLine1: string;
    city: string;
    postalCode: string;
    country: string;
}

export interface Order {
    id: string;
    date: string;
    customerName: string;
    items: CartItem[];
    total: number;
    paymentMethod: PaymentMethod;
    paymentDetails: CreditCardDetails | EFTDetails | null;
    shippingAddress?: AddressDetails;
}

export interface Message {
    id: number;
    sender: 'user' | 'support';
    text: string;
    timestamp: string;
    read: boolean;
}

export interface Conversation {
    id: number;
    customerName: string;
    subject: string;
    lastMessage: string;
    lastMessageTimestamp: string;
    unreadCount: number;
    messages: Message[];
}