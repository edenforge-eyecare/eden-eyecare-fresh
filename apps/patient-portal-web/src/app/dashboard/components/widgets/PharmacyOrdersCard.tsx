'use client';

import { ShoppingCart, ChevronRight, Package } from 'lucide-react';
import { useEffect, useState } from 'react';
import { pharmacyOrdersStorage } from '../../../../../lib/localStorage';
import type { PharmacyOrder } from '../../../../../lib/mockData';

export default function PharmacyOrdersCard() {
  const [latestOrder, setLatestOrder] = useState<PharmacyOrder | null>(null);

  useEffect(() => {
    const orders = pharmacyOrdersStorage.getAll();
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
      'processing': 'bg-yellow-100 text-yellow-700',
      'packed': 'bg-purple-100 text-purple-700',
      'shipped': 'bg-indigo-100 text-indigo-700',
      'delivered': 'bg-emerald-100 text-emerald-700',
      'ready-for-pickup': 'bg-green-100 text-green-700',
    };
    return colors[status as keyof typeof colors] || 'bg-gray-100 text-gray-700';
  };

  const getStatusText = (status: string) => {
    const text = {
      'received': 'Received',
      'processing': 'Processing',
      'packed': 'Packed',
      'shipped': 'Shipped',
      'delivered': 'Delivered',
      'ready-for-pickup': 'Ready for Pickup',
    };
    return text[status as keyof typeof text] || status;
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 bg-teal-100 rounded-lg flex items-center justify-center">
          <ShoppingCart className="w-5 h-5 text-teal-600" />
        </div>
        <div>
          <h3 className="font-semibold text-gray-900">Pharmacy Orders</h3>
          <p className="text-sm text-gray-500">Latest prescription</p>
        </div>
      </div>

      {latestOrder ? (
        <div className="space-y-4">
          <div className="flex items-start gap-3">
            <Package className="w-5 h-5 text-gray-400 mt-0.5" />
            <div className="flex-1">
              <p className="font-medium text-gray-900 text-sm mb-1">
                Order #{latestOrder.orderNumber}
              </p>
              <p className="text-sm text-gray-600 mb-2">
                {latestOrder.medications.map(m => m.name).join(', ')}
              </p>
              <div className="flex items-center gap-2">
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(latestOrder.status)}`}>
                  {getStatusText(latestOrder.status)}
                </span>
                <span className="text-xs text-gray-500">
                  {formatDate(latestOrder.orderDate)}
                </span>
              </div>
            </div>
          </div>

          {latestOrder.trackingNumber && (
            <div className="pt-3 border-t border-gray-100">
              <p className="text-xs text-gray-500 mb-1">Tracking Number</p>
              <p className="text-sm font-mono text-gray-900">{latestOrder.trackingNumber}</p>
            </div>
          )}

          <button className="w-full h-11 flex items-center justify-center gap-2 text-emerald-600 hover:text-emerald-700 font-medium text-base rounded-lg hover:bg-emerald-50 transition">
            Track Order
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      ) : (
        <div className="text-center py-8">
          <ShoppingCart className="w-12 h-12 text-gray-300 mx-auto mb-3" />
          <p className="text-gray-500 text-sm mb-4">No pharmacy orders yet</p>
          <button className="h-11 bg-gradient-to-r from-emerald-500 to-teal-600 text-white px-4 rounded-lg hover:from-emerald-600 hover:to-teal-700 transition font-medium text-base">
            Browse Medications
          </button>
        </div>
      )}
    </div>
  );
}
