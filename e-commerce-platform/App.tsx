import React, { useState, useMemo, useEffect } from 'react';
import { ThemeProvider } from './hooks/useTheme';
import { LoginPage } from './components/LoginPage';
import { RegisterPage } from './components/RegisterPage';
import { HomePage } from './components/HomePage';
import { Header } from './components/Header';
import { ProductDetailPage } from './components/ProductDetailPage';
import { CorporateDashboard } from './components/corporate/CorporateDashboard';
import { CartSidebar } from './components/CartSidebar';
import { CheckoutModal } from './components/CheckoutModal';
import { MessagesModal } from './components/MessagesModal';
import { FloatingSupportButton } from './components/FloatingSupportButton';
import { ForgotPasswordPage } from './components/ForgotPasswordPage';
import { mockOrders, mockConversations, mockUsers, mockProducts } from './data';
import { productAPI, userAPI, orderAPI, conversationAPI } from './services/api';
import type { Page, Product, CartItem, Order, Conversation, Message, User } from './types';


export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('login');
  const [loggedInUserType, setLoggedInUserType] = useState<User['role'] | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [orders, setOrders] = useState<Order[]>(mockOrders);
  const [conversations, setConversations] = useState<Conversation[]>(mockConversations);
  const [isMessagesModalOpen, setIsMessagesModalOpen] = useState(false);
  const [products, setProducts] = useState<Product[]>(mockProducts);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(false);

  // Ürünleri yeniden yükle
  const refreshProducts = async () => {
    try {
      setLoading(true);
      const productsData = await productAPI.getAll();
      setProducts(productsData);
    } catch (error) {
      console.error('Ürünler yüklenirken hata:', error);
      setProducts(mockProducts);
    } finally {
      setLoading(false);
    }
  };

  // API'den ürünleri yükle
  useEffect(() => {
    refreshProducts();
  }, []);

  // API'den siparişleri yükle (geçici olarak devre dışı)
  // useEffect(() => {
  //   const loadOrders = async () => {
  //     try {
  //       const ordersData = await orderAPI.getAll();
  //       setOrders(ordersData);
  //     } catch (error) {
  //       console.error('Siparişler yüklenirken hata:', error);
  //     }
  //   };

  //   loadOrders();
  // }, []);

  // API'den konuşmaları yükle (geçici olarak devre dışı)
  // useEffect(() => {
  //   const loadConversations = async () => {
  //     try {
  //       const conversationsData = await conversationAPI.getAll();
  //       setConversations(conversationsData);
  //     } catch (error) {
  //       console.error('Konuşmalar yüklenirken hata:', error);
  //     }
  //   };

  //   loadConversations();
  // }, []);
  
  const handleLogin = async (email: string, password: string) => {
    try {
      setLoading(true);
      
      // Önce API'den giriş yapmayı dene
      try {
        const user = await userAPI.login({ email, password });
        setCurrentUser(user);
        setLoggedInUserType(user.role);
        
        if (user.role === 'corporate') {
          setCurrentPage('corporate_dashboard');
        } else {
          setCurrentPage('home');
        }
        return;
      } catch (apiError) {
        console.log('API giriş başarısız, mock data deneniyor...');
      }
      
      // API başarısız olursa mock data ile dene
      const user = mockUsers.find(u => u.email.toLowerCase() === email.toLowerCase());

      if (!user) {
          alert('Geçersiz e-posta veya şifre.');
          return;
      }

      if (user.role === 'corporate' && password === 'admin') {
          setLoggedInUserType('corporate');
          setCurrentPage('corporate_dashboard');
      } else if (user.role === 'customer' && password === '123') {
          setLoggedInUserType('customer');
          setCurrentPage('home');
      } else {
          alert('Geçersiz e-posta veya şifre.');
      }
    } catch (error) {
      console.error('Giriş hatası:', error);
      alert('Giriş yaparken hata oluştu!');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    setLoggedInUserType(null);
    setCurrentPage('login');
    setCartItems([]);
  };

  const handleProductSelect = (product: Product) => {
    setSelectedProduct(product);
    setCurrentPage('product_detail');
  };

  const handleAddToCart = (product: Product, quantity: number = 1) => {
    setCartItems(prevItems => {
        const existingItem = prevItems.find(item => item.product.id === product.id);
        if (existingItem) {
            const newQuantity = Math.min(existingItem.quantity + quantity, product.stock);
            return prevItems.map(item => item.product.id === product.id ? {...item, quantity: newQuantity} : item);
        }
        return [...prevItems, { product, quantity }];
    });
    setIsCartOpen(true);
  };
  
  const handleRemoveFromCart = (productId: number) => {
      setCartItems(prev => prev.filter(item => item.product.id !== productId));
  };

  const handleUpdateCartQuantity = (productId: number, quantity: number) => {
      setCartItems(prev => prev.map(item => item.product.id === productId ? {...item, quantity: Math.max(1, Math.min(quantity, item.product.stock))} : item));
  };
  
  const handlePlaceOrder = (newOrderData: Omit<Order, 'id' | 'date' | 'customerName'>) => {
      const newOrder: Order = {
          ...newOrderData,
          id: `ORD-${Date.now()}`,
          date: new Date().toISOString().split('T')[0],
          customerName: 'Mock Customer' // In a real app, this would come from user state
      };
      setOrders(prev => [newOrder, ...prev]);
      setCartItems([]);
      setIsCheckoutOpen(false);
      alert('Siparişiniz başarıyla alındı!');
  };

  const handleSendMessage = (conversationId: number, text: string, sender: 'user' | 'support') => {
    if (!text.trim()) return;
    
    console.log('handleSendMessage called:', { conversationId, text, sender, currentUser });

    const newMessage: Message = {
        id: Date.now(),
        sender,
        text,
        timestamp: new Date().toISOString(),
        read: true,
    };
    
    setConversations(prev => {
        // Konuşma var mı kontrol et
        const existingConversation = prev.find(c => c.id === conversationId);
        
        if (existingConversation) {
            // Mevcut konuşmaya mesaj ekle
            return prev.map(c => {
                if (c.id === conversationId) {
                    const updatedMessages = [...c.messages, newMessage];
                    const unreadCount = sender === 'user' ? (c.unreadCount || 0) + 1 : c.unreadCount;
                    
                    return {
                        ...c,
                        messages: updatedMessages,
                        lastMessage: text,
                        lastMessageTimestamp: newMessage.timestamp,
                        unreadCount: unreadCount,
                    };
                }
                return c;
            });
        } else {
            // Yeni konuşma oluştur (sadece müşteri tarafından)
            if (sender === 'user' && currentUser) {
                const newConversation: Conversation = {
                    id: Date.now(),
                    customerName: currentUser.name,
                    subject: 'Yeni Destek Talebi',
                    lastMessage: text,
                    lastMessageTimestamp: newMessage.timestamp,
                    unreadCount: 1,
                    messages: [newMessage]
                };
                return [newConversation, ...prev];
            }
            return prev;
        }
    });
  };

  const handleMarkConversationAsRead = (conversationId: number) => {
    setConversations(prev => prev.map(c => 
        c.id === conversationId 
        ? { ...c, unreadCount: 0 }
        : c
    ));
  };

  const handleResetAll = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/reset', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
      });
      
      if (response.ok) {
        alert('Tüm veriler başarıyla sıfırlandı!');
        // Sayfayı yenile
        window.location.reload();
      } else {
        alert('Veri sıfırlama hatası!');
      }
    } catch (error) {
      console.error('Reset hatası:', error);
      alert('Veri sıfırlama hatası!');
    }
  };
  
  const currentUserConversation = useMemo(() => {
    if (loggedInUserType === 'customer' && currentUser) {
        // Giriş yapan kullanıcının konuşmasını bul
        return conversations.find(c => c.customerName === currentUser.name) || null;
    }
    return null;
  }, [conversations, loggedInUserType, currentUser]);
  
  const cartItemCount = useMemo(() => cartItems.reduce((sum, item) => sum + item.quantity, 0), [cartItems]);
  const cartTotal = useMemo(() => cartItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0), [cartItems]);

  const renderPage = () => {
    switch (currentPage) {
      case 'login':
        return <LoginPage onLogin={handleLogin} onNavigateToRegister={() => setCurrentPage('register')} onNavigateToForgotPassword={() => setCurrentPage('forgot_password')} />;
      case 'register':
        return <RegisterPage onRegister={() => setCurrentPage('login')} onNavigateToLogin={() => setCurrentPage('login')} />;
      case 'forgot_password':
        return <ForgotPasswordPage onNavigateToLogin={() => setCurrentPage('login')} />;
      case 'home':
        return <HomePage products={products} loading={loading} onProductSelect={handleProductSelect} onAddToCart={handleAddToCart} />;
      case 'product_detail':
        if (selectedProduct) {
          return <ProductDetailPage product={selectedProduct} onBack={() => setCurrentPage('home')} onAddToCart={handleAddToCart} />;
        }
        return <HomePage onProductSelect={handleProductSelect} onAddToCart={handleAddToCart} />; // fallback
      case 'corporate_dashboard':
        return <CorporateDashboard 
            onLogout={handleLogout} 
            conversations={conversations}
            onSendMessage={(convId, text) => handleSendMessage(convId, text, 'support')}
            onMarkAsRead={handleMarkConversationAsRead}
            onProductAdded={refreshProducts}
            onResetAll={handleResetAll}
        />;
      default:
        return <LoginPage onLogin={handleLogin} onNavigateToRegister={() => setCurrentPage('register')} onNavigateToForgotPassword={() => setCurrentPage('forgot_password')} />;
    }
  };

  return (
    <ThemeProvider>
        <div className="flex flex-col min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
            {loggedInUserType && <Header 
              cartItemCount={cartItemCount}
              onCartClick={() => setIsCartOpen(true)}
              onLogout={handleLogout}
              loggedInUserType={loggedInUserType}
              onNavigateHome={() => setCurrentPage('home')}
            />}
            {renderPage()}
            {loggedInUserType === 'customer' && (
              <>
                <CartSidebar 
                  isOpen={isCartOpen}
                  onClose={() => setIsCartOpen(false)}
                  items={cartItems}
                  onRemove={handleRemoveFromCart}
                  onUpdateQuantity={handleUpdateCartQuantity}
                  onCheckout={() => {
                      setIsCartOpen(false);
                      setIsCheckoutOpen(true);
                  }}
                />
                <CheckoutModal 
                  isOpen={isCheckoutOpen}
                  onClose={() => setIsCheckoutOpen(false)}
                  total={cartTotal}
                  items={cartItems}
                  onPlaceOrder={handlePlaceOrder}
                />
                 <FloatingSupportButton onClick={() => setIsMessagesModalOpen(true)} />
                 <MessagesModal 
                    isOpen={isMessagesModalOpen}
                    onClose={() => setIsMessagesModalOpen(false)}
                    conversation={currentUserConversation}
                    onSendMessage={(text) => {
                        if (currentUserConversation) {
                            handleSendMessage(currentUserConversation.id, text, 'user');
                        } else {
                            // Yeni konuşma oluştur
                            handleSendMessage(0, text, 'user');
                        }
                    }}
                />
              </>
            )}
        </div>
    </ThemeProvider>
  );
}