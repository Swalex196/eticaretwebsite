import React, { useState, useMemo } from 'react';
import { mockProducts as initialProducts } from '../../data';
import type { Product } from '../../types';
import { StarRating } from '../StarRating';

export const ReviewManagement: React.FC = () => {
  const [products, setProducts] = useState<Product[]>(initialProducts);

  const flattenedReviews = useMemo(() => {
    return products
      .flatMap(product => 
        product.reviews.map(review => ({
          ...review,
          productName: product.name,
          productId: product.id,
        }))
      )
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [products]);

  const handleApproveReview = (productId: number, reviewId: number) => {
    setProducts(prevProducts => 
      prevProducts.map(product => {
        if (product.id === productId) {
          return {
            ...product,
            reviews: product.reviews.map(review => {
              if (review.id === reviewId) {
                return { ...review, status: 'approved' };
              }
              return review;
            }),
          };
        }
        return product;
      })
    );
  };

  const handleDeleteReview = (productId: number, reviewId: number) => {
    setProducts(prevProducts => 
      prevProducts.map(product => {
        if (product.id === productId) {
          return {
            ...product,
            reviews: product.reviews.filter(review => review.id !== reviewId),
          };
        }
        return product;
      })
    );
  };

  return (
    <div className="p-6">
      <h3 className="text-2xl font-semibold text-gray-800 dark:text-white mb-6">Yorum Yönetimi</h3>
      <div className="overflow-x-auto bg-white dark:bg-gray-800 rounded-lg shadow">
        <table className="min-w-full">
          <thead className="bg-gray-50 dark:bg-gray-700">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Ürün</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Yazar</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Puan</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Yorum</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Durum</th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">İşlemler</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 dark:divide-gray-600">
            {flattenedReviews.map(review => (
              <tr key={review.id}>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">{review.productName}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-300">{review.author}</td>
                <td className="px-6 py-4 whitespace-nowrap"><StarRating rating={review.rating} /></td>
                <td className="px-6 py-4 text-sm text-gray-500 dark:text-gray-300 max-w-xs truncate">{review.comment}</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  {review.status === 'approved' ? (
                    <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800 dark:bg-green-800 dark:text-green-100">
                      Onaylandı
                    </span>
                  ) : (
                    <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-yellow-100 text-yellow-800 dark:bg-yellow-800 dark:text-yellow-100">
                      Beklemede
                    </span>
                  )}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium space-x-4">
                  {review.status === 'pending' && (
                    <button onClick={() => handleApproveReview(review.productId, review.id)} className="text-green-600 hover:text-green-900 dark:text-green-500 dark:hover:text-green-400">Onayla</button>
                  )}
                  <button onClick={() => handleDeleteReview(review.productId, review.id)} className="text-red-600 hover:text-red-900 dark:text-red-500 dark:hover:text-red-400">Sil</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};