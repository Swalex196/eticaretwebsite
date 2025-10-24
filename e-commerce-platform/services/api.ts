const API_BASE_URL = 'http://localhost:5000/api';

// API çağrıları için yardımcı fonksiyon
const apiCall = async (endpoint: string, options: RequestInit = {}) => {
  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    });

    if (!response.ok) {
      throw new Error(`API Error: ${response.status}`);
    }

    return response.json();
  } catch (error) {
    console.error('API Call Error:', error);
    throw error;
  }
};

// Ürün API'leri
export const productAPI = {
  getAll: () => apiCall('/products'),
  getById: (id: string) => apiCall(`/products/${id}`),
  create: (product: any) => apiCall('/products', {
    method: 'POST',
    body: JSON.stringify(product),
  }),
  update: (id: string, product: any) => apiCall(`/products/${id}`, {
    method: 'PUT',
    body: JSON.stringify(product),
  }),
  delete: (id: string) => apiCall(`/products/${id}`, {
    method: 'DELETE',
  }),
};

// Kullanıcı API'leri
export const userAPI = {
  getAll: () => apiCall('/users'),
  getById: (id: string) => apiCall(`/users/${id}`),
  register: (userData: any) => apiCall('/users/register', {
    method: 'POST',
    body: JSON.stringify(userData),
  }),
  login: (credentials: { email: string; password: string }) => apiCall('/users/login', {
    method: 'POST',
    body: JSON.stringify(credentials),
  }),
  update: (id: string, userData: any) => apiCall(`/users/${id}`, {
    method: 'PUT',
    body: JSON.stringify(userData),
  }),
};

// Sipariş API'leri
export const orderAPI = {
  getAll: () => apiCall('/orders'),
  getById: (id: string) => apiCall(`/orders/${id}`),
  getByUserId: (userId: string) => apiCall(`/orders/user/${userId}`),
  create: (orderData: any) => apiCall('/orders', {
    method: 'POST',
    body: JSON.stringify(orderData),
  }),
  updateStatus: (id: string, status: string) => apiCall(`/orders/${id}/status`, {
    method: 'PUT',
    body: JSON.stringify({ status }),
  }),
};

// Konuşma API'leri
export const conversationAPI = {
  getAll: () => apiCall('/conversations'),
  getById: (id: string) => apiCall(`/conversations/${id}`),
  getByUserId: (userId: string) => apiCall(`/conversations/user/${userId}`),
  create: (conversationData: any) => apiCall('/conversations', {
    method: 'POST',
    body: JSON.stringify(conversationData),
  }),
  sendMessage: (id: string, messageData: { text: string; sender: 'user' | 'support' }) => 
    apiCall(`/conversations/${id}/messages`, {
      method: 'POST',
      body: JSON.stringify(messageData),
    }),
  markAsRead: (id: string) => apiCall(`/conversations/${id}/read`, {
    method: 'PUT',
  }),
};
