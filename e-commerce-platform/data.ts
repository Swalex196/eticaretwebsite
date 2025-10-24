import { Product, User, Cart, ReturnRequest, Transaction, Order, Conversation, PaymentMethod } from './types';

const generateReviews = (count: number, productName: string) => {
  const reviews = [];
  for (let i = 1; i <= count; i++) {
    const rating = parseFloat((3 + Math.random() * 2).toFixed(1));
    reviews.push({
      id: parseInt(`${(Math.random() * 1000)}${i}`),
      author: `Kullanıcı ${i}`,
      rating: rating,
      comment: `${productName} için harika bir yorum. ${rating > 4 ? 'Kesinlikle tavsiye ederim!' : 'Fena değil.'}`,
      date: new Date(Date.now() - i * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      status: i % 3 === 0 ? 'pending' : 'approved' as 'pending' | 'approved',
    });
  }
  return reviews;
};

export const mockProducts: Product[] = [
  {
    id: 1,
    name: 'Altın Zarafet Yüzük',
    price: 2500.00,
    description: '14 ayar altından el işçiliğiyle üretilmiş bu zarif yüzük, her anınıza ışıltı katacak. Modern tasarımı ve parlaklığıyla göz kamaştırır.',
    imageUrls: ['https://images.unsplash.com/photo-1611652033957-55e1a353604a?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Z29sZCUyMHJpbmd8ZW58MHx8MHx8fDA%3D', 'https://images.unsplash.com/photo-1598556146869-aeb11b3a129f?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Z29sZCUyMHJpbmd8ZW58MHx8MHx8fDA%3D'],
    stock: 15,
    reviews: generateReviews(5, 'Altın Zarafet Yüzük'),
  },
  {
    id: 2,
    name: 'Pırlanta Işıltısı Kolye',
    price: 7800.50,
    description: 'Merkezinde yer alan 0.5 karat pırlanta ile bu kolye, lüks ve şıklığı bir araya getiriyor. Özel günleriniz için mükemmel bir seçim.',
    imageUrls: ['https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8ZGlhbW9uZCUyMG5lY2tsYWNlfGVufDB8fDB8fHww', 'https://images.unsplash.com/photo-1610495228515-c1d1d5a374c4?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8ZGlhbW9uZCUyMG5lY2tsYWNlfGVufDB8fDB8fHww'],
    stock: 8,
    reviews: generateReviews(3, 'Pırlanta Işıltısı Kolye'),
  },
  {
    id: 3,
    name: 'Vintage Altın Bileklik',
    price: 4250.00,
    description: 'Geçmişin zarafetini günümüze taşıyan bu vintage tasarım bileklik, 22 ayar altından üretilmiştir ve otantik bir görünüme sahiptir.',
    imageUrls: ['https://images.unsplash.com/photo-162092120-136925412049?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Z29sZCUyMGJyYWNlbGV0fGVufDB8fDB8fHww', 'https://images.unsplash.com/photo-1611955952493-9c107a68341a?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8Z29sZCUyMGJyYWNlbGV0fGVufDB8fDB8fHww'],
    stock: 5,
    reviews: generateReviews(7, 'Vintage Altın Bileklik'),
  },
    // Add more products...
];

export const mockUsers: User[] = [
  {
    id: 1, name: 'Ayşe Yılmaz', email: 'ayse.yilmaz@example.com', role: 'customer', phoneNumber: '5551112233', avatarUrl: 'https://i.pravatar.cc/150?u=ayse', registrationDate: '2023-01-15', totalSpent: 12500, totalOrders: 3, returnRequests: 0,
    purchaseHistory: [
      { orderId: 'ORD-123', productName: 'Altın Zarafet Yüzük', purchaseDate: '2023-10-01', amount: 2500 },
      { orderId: 'ORD-456', productName: 'Pırlanta Işıltısı Kolye', purchaseDate: '2023-05-20', amount: 7800.50 },
    ]
  },
  {
    id: 2, name: 'Mehmet Kaya', email: 'mehmet.kaya@example.com', role: 'customer', phoneNumber: '5554445566', avatarUrl: 'https://i.pravatar.cc/150?u=mehmet', registrationDate: '2022-11-20', totalSpent: 4250, totalOrders: 1, returnRequests: 1,
     purchaseHistory: [
      { orderId: 'ORD-789', productName: 'Vintage Altın Bileklik', purchaseDate: '2023-09-15', amount: 4250 },
    ]
  },
  {
    id: 99, name: 'Admin User', email: 'admin@example.com', role: 'corporate', phoneNumber: '5559998877', avatarUrl: 'https://i.pravatar.cc/150?u=admin', registrationDate: '2022-01-01', totalSpent: 0, totalOrders: 0, returnRequests: 0,
    purchaseHistory: []
  }
];

export const mockCarts: Cart[] = [
    { userId: 1, userName: 'Ayşe Yılmaz', items: [{ product: mockProducts[0], quantity: 1 }, { product: mockProducts[1], quantity: 1 }] },
    { userId: 2, userName: 'Mehmet Kaya', items: [{ product: mockProducts[2], quantity: 1 }] },
];

export const mockReturnRequests: ReturnRequest[] = [
    { id: 1, customerName: 'Mehmet Kaya', orderId: 'ORD-789', productName: 'Vintage Altın Bileklik', reason: 'Ürün beklentimi karşılamadı, rengi fotoğraftakinden farklı.', status: 'pending' },
    { id: 2, customerName: 'Zeynep Öztürk', orderId: 'ORD-987', productName: 'Safir Damlası Küpe', reason: 'Kargo sırasında hasar görmüş.', status: 'approved' },
];

export const mockTransactions: Transaction[] = Array.from({ length: 15 }).map((_, i) => {
    const revenue = Math.random() * 5000 + 10000;
    const cost = revenue * (Math.random() * 0.4 + 0.3); // Cost is 30-70% of revenue
    return {
        date: new Date(Date.now() - i * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        totalRevenue: revenue,
        totalCost: cost,
    };
});

export const mockOrders: Order[] = [
    { id: 'ORD-123', customerName: 'Ayşe Yılmaz', date: '2023-10-01', items: [{product: mockProducts[0], quantity: 1}], total: 2500, paymentMethod: PaymentMethod.CreditCard, paymentDetails: { cardHolder: 'Ayşe Yılmaz', cardNumber: '4242424242421234', expiryDate: '12/25', cvv: '123' } },
    { id: 'ORD-456', customerName: 'Ayşe Yılmaz', date: '2023-05-20', items: [{product: mockProducts[1], quantity: 1}], total: 7800.50, paymentMethod: PaymentMethod.EFT, paymentDetails: { iban: 'TR330006100519786457841326'} },
    { id: 'ORD-789', customerName: 'Mehmet Kaya', date: '2023-09-15', items: [{product: mockProducts[2], quantity: 1}], total: 4250, paymentMethod: PaymentMethod.CashOnDelivery, paymentDetails: null, shippingAddress: { addressLine1: 'Örnek Mah. Test Cad. No:1 Daire:2', city: 'Ankara', postalCode: '06000', country: 'Türkiye'} },
];

export const mockConversations: Conversation[] = [
  {
    id: 1,
    customerName: 'Ayşe Yılmaz',
    subject: 'Sipariş ORD-123 Hakkında',
    lastMessage: 'Yardımınız için teşekkür ederim!',
    lastMessageTimestamp: '2023-10-28T14:30:00Z',
    unreadCount: 0,
    messages: [
      { id: 1, sender: 'user', text: 'Merhaba, siparişimin durumu hakkında bilgi alabilir miyim?', timestamp: '2023-10-28T14:20:00Z', read: true },
      { id: 2, sender: 'support', text: 'Merhaba Ayşe Hanım, siparişiniz kargoya verilmiştir. Takip numaranız: XYZ123456', timestamp: '2023-10-28T14:25:00Z', read: true },
      { id: 3, sender: 'user', text: 'Yardımınız için teşekkür ederim!', timestamp: '2023-10-28T14:30:00Z', read: true },
    ],
  },
  {
    id: 2,
    customerName: 'Mehmet Kaya',
    subject: 'İade Talebi Hk.',
    lastMessage: 'Tamamdır, bekliyorum.',
    lastMessageTimestamp: '2023-10-27T11:00:00Z',
    unreadCount: 1,
    messages: [
       { id: 1, sender: 'user', text: 'İade talebim ne zaman sonuçlanır?', timestamp: '2023-10-27T10:55:00Z', read: true },
       { id: 2, sender: 'support', text: 'Mehmet Bey, talebiniz inceleniyor. En kısa sürede size dönüş yapacağız.', timestamp: '2023-10-27T10:58:00Z', read: false },
       { id: 3, sender: 'user', text: 'Tamamdır, bekliyorum.', timestamp: '2023-10-27T11:00:00Z', read: false },
    ],
  }
];