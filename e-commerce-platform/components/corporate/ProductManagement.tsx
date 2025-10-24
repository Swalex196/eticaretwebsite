
import React, { useState, useEffect } from 'react';
import { mockProducts as initialProducts } from '../../data';
import { productAPI } from '../../services/api';
import type { Product } from '../../types';

interface ProductManagementProps {
  onProductAdded?: () => void;
}

export const ProductManagement: React.FC<ProductManagementProps> = ({ onProductAdded }) => {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newProduct, setNewProduct] = useState({ name: '', price: '', stock: '', imageUrl: '', description: '' });
  const [loading, setLoading] = useState(false);

  // API'den ürünleri yükle
  useEffect(() => {
    const loadProducts = async () => {
      try {
        setLoading(true);
        const productsData = await productAPI.getAll();
        setProducts(productsData);
      } catch (error) {
        console.error('Ürünler yüklenirken hata:', error);
        // Hata durumunda mock data kullan
        setProducts(initialProducts);
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setNewProduct(prev => ({ ...prev, [name]: value }));
  };

  const handleAddProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setLoading(true);
      
      const productToAdd = {
        name: newProduct.name,
        price: parseFloat(newProduct.price),
        stock: parseInt(newProduct.stock, 10),
        imageUrls: [newProduct.imageUrl || `https://picsum.photos/seed/${newProduct.name}/400/300`],
        description: newProduct.description || 'Ürün açıklaması',
        reviews: [],
      };

      const savedProduct = await productAPI.create(productToAdd);
      setProducts(prev => [savedProduct, ...prev]);
      setNewProduct({ name: '', price: '', stock: '', imageUrl: '', description: '' });
      setShowAddForm(false);
      alert('Ürün başarıyla eklendi!');
      
      // Ana sayfadaki ürün listesini yenile
      if (onProductAdded) {
        onProductAdded();
      }
    } catch (error) {
      console.error('Ürün eklenirken hata:', error);
      alert('Ürün eklenirken hata oluştu!');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteProduct = async (id: number) => {
    try {
      await productAPI.delete(id.toString());
      setProducts(prev => prev.filter(p => p.id !== id));
      alert('Ürün başarıyla silindi!');
    } catch (error) {
      console.error('Ürün silinirken hata:', error);
      alert('Ürün silinirken hata oluştu!');
    }
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-2xl font-semibold text-gray-800 dark:text-white">Ürün Yönetimi</h3>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors"
        >
          {showAddForm ? 'İptal' : 'Yeni Ürün Ekle'}
        </button>
      </div>

      {showAddForm && (
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md mb-6">
          <form onSubmit={handleAddProduct} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input type="text" name="name" value={newProduct.name} onChange={handleInputChange} placeholder="Ürün Adı" required className="p-2 rounded border bg-gray-50 dark:bg-gray-700 dark:border-gray-600" />
            <input type="number" name="price" value={newProduct.price} onChange={handleInputChange} placeholder="Fiyat" required className="p-2 rounded border bg-gray-50 dark:bg-gray-700 dark:border-gray-600" />
            <input type="number" name="stock" value={newProduct.stock} onChange={handleInputChange} placeholder="Stok Adedi" required className="p-2 rounded border bg-gray-50 dark:bg-gray-700 dark:border-gray-600" />
            <input type="text" name="imageUrl" value={newProduct.imageUrl} onChange={handleInputChange} placeholder="Resim URL (isteğe bağlı)" className="p-2 rounded border bg-gray-50 dark:bg-gray-700 dark:border-gray-600" />
            <textarea name="description" value={newProduct.description} onChange={handleInputChange} placeholder="Ürün Açıklaması" className="md:col-span-2 p-2 rounded border bg-gray-50 dark:bg-gray-700 dark:border-gray-600" rows={3} />
            <button type="submit" disabled={loading} className="md:col-span-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50">
              {loading ? 'Ekleniyor...' : 'Ekle'}
            </button>
          </form>
        </div>
      )}

      <div className="overflow-x-auto bg-white dark:bg-gray-800 rounded-lg shadow">
        <table className="min-w-full">
          <thead className="bg-gray-50 dark:bg-gray-700">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Ürün</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Fiyat</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Stok</th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">İşlemler</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 dark:divide-gray-600">
            {products.map(product => (
              <tr key={product.id}>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <div className="flex-shrink-0 h-10 w-10">
                      {/* FIX: Changed `product.imageUrl` to `product.imageUrls[0]` as `imageUrls` is an array. */}
                      <img className="h-10 w-10 rounded-full object-cover" src={product.imageUrls[0]} alt={product.name} />
                    </div>
                    <div className="ml-4">
                      <div className="text-sm font-medium text-gray-900 dark:text-white">{product.name}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-300">${product.price.toFixed(2)}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-300">{product.stock}</td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <button onClick={() => handleDeleteProduct(product.id)} className="text-red-600 hover:text-red-900 dark:text-red-500 dark:hover:text-red-400">Sil</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
