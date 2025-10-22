'use client';

import { Glasses, ChevronRight, Eye } from 'lucide-react';
import { useEffect, useState } from 'react';
import { eyewearOrdersStorage } from '../../../../../lib/localStorage';
import type { EyewearOrder } from '../../../../../lib/mockData';

export default function OpticalShopCard() {
  const [latestOrder, setLatestOrder] = useState<EyewearOrder | null>(null);

  useEffect(() => {
    const orders = eyewearOrdersStorage.getAll();
    if (orders.length > 0) {
      const sortedOrders = [...orders].sort((a, b) => 
        new Date(b.orderDate).getTime() - new Date(a.orderDate).getTime()
      );
      setLatestOrder(sortedOrders[0]);
    }
  }, []);

  const getStatusColor = (status: string) => {
    const colors = {
      'received': 'bg-blue-100 text-blue-700',
      'lens-grinding': 'bg-yellow-100 text-yellow-700',
      'quality-check': 'bg-purple-100 text-purple-700',
      'shipped': 'bg-indigo-100 text-indigo-700',
      'delivered': 'bg-emerald-100 text-emerald-700',
    };
    return colors[status as keyof typeof colors] || 'bg-gray-100 text-gray-700';
  };

  const getStatusText = (status: string) => {
    const text = {
      'received': 'Order Received',
      'lens-grinding': 'Lens Grinding',
      'quality-check': 'Quality Check',
      'shipped': 'Shipped',
      'delivered': 'Delivered',
    };
    return text[status as keyof typeof text] || status;
  };

  return (
    <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl border border-purple-200 p-6">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
          <Glasses className="w-5 h-5 text-purple-600" />
        </div>
        <div>
          <h3 className="font-semibold text-gray-900">Optical Shop</h3>
          <p className="text-sm text-gray-600">Eyewear & contacts</p>
        </div>
      </div>

      {latestOrder ? (
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4">
            <p className="font-medium text-gray-900 text-sm mb-1">
              Latest Order: {latestOrder.frameName}
            </p>
            <p className="text-xs text-gray-500 mb-3">
              Order #{latestOrder.orderNumber}
            </p>
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(latestOrder.status)}`}>
              {getStatusText(latestOrder.status)}
            </span>
          </div>

          <button className="w-full h-11 flex items-center justify-center gap-2 text-purple-600 hover:text-purple-700 font-medium text-base rounded-lg bg-white hover:bg-purple-50 transition border border-purple-200">
            Track Order
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      ) : (
        <div>
          <div className="bg-white rounded-lg p-4 mb-4">
            <Eye className="w-12 h-12 text-purple-300 mx-auto mb-3" />
            <p className="text-center text-gray-600 text-sm mb-2">
              Browse our collection of designer frames and lenses
            </p>
          </div>

          <button className="w-full h-11 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 rounded-lg hover:from-purple-700 hover:to-pink-700 transition font-medium text-base flex items-center justify-center gap-2 shadow-md">
            <Glasses className="w-4 h-4" />
            Browse Eyewear
          </button>
        </div>
      )}
    </div>
  );
}
