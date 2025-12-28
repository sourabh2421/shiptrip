import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Package, Search, Calendar, DollarSign, Truck, CheckCircle, Clock, XCircle } from 'lucide-react';

const OrderHistory = () => {
  const { t } = useTranslation();
  const [filter, setFilter] = useState('all');

  const orders = [
    {
      id: 'ORD-001',
      date: '2024-01-15',
      items: 3,
      total: 149.97,
      status: 'delivered',
      statusText: 'Delivered',
      icon: CheckCircle,
      color: 'text-green-600'
    },
    {
      id: 'ORD-002',
      date: '2024-01-20',
      items: 2,
      total: 89.98,
      status: 'shipped',
      statusText: 'Shipped',
      icon: Truck,
      color: 'text-blue-600'
    },
    {
      id: 'ORD-003',
      date: '2024-01-25',
      items: 1,
      total: 49.99,
      status: 'processing',
      statusText: 'Processing',
      icon: Clock,
      color: 'text-yellow-600'
    },
    {
      id: 'ORD-004',
      date: '2024-01-10',
      items: 4,
      total: 199.96,
      status: 'delivered',
      statusText: 'Delivered',
      icon: CheckCircle,
      color: 'text-green-600'
    },
    {
      id: 'ORD-005',
      date: '2024-01-05',
      items: 2,
      total: 79.98,
      status: 'cancelled',
      statusText: 'Cancelled',
      icon: XCircle,
      color: 'text-red-600'
    },
  ];

  const filteredOrders = filter === 'all' 
    ? orders 
    : orders.filter(order => order.status === filter);

  return (
    <div className="w-full bg-gray-50 dark:bg-gray-900 min-h-screen py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-2">
            {t('navbar.orderHistory')}
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            View and track all your orders
          </p>
        </div>

        {/* Filters */}
        <div className="mb-6 flex flex-wrap gap-3">
          {['all', 'delivered', 'shipped', 'processing', 'cancelled'].map((status) => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                filter === status
                  ? 'bg-blue-600 text-white'
                  : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
            >
              {status.charAt(0).toUpperCase() + status.slice(1)}
            </button>
          ))}
        </div>

        {/* Orders List */}
        <div className="space-y-4">
          {filteredOrders.length > 0 ? (
            filteredOrders.map((order) => {
              const StatusIcon = order.icon;
              return (
                <div
                  key={order.id}
                  className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow"
                >
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div className="flex items-start space-x-4">
                      <div className="bg-blue-100 dark:bg-blue-900/30 p-3 rounded-lg">
                        <Package className="text-blue-600 dark:text-blue-400" size={24} />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                          {order.id}
                        </h3>
                        <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
                          <div className="flex items-center space-x-1">
                            <Calendar size={14} />
                            <span>{order.date}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Package size={14} />
                            <span>{order.items} {order.items === 1 ? 'item' : 'items'}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col md:flex-row md:items-center gap-4">
                      <div className="flex items-center space-x-2">
                        <StatusIcon className={order.color} size={20} />
                        <span className={`font-medium ${order.color}`}>
                          {order.statusText}
                        </span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <DollarSign className="text-gray-400" size={18} />
                        <span className="text-xl font-bold text-gray-900 dark:text-white">
                          ${order.total.toFixed(2)}
                        </span>
                      </div>
                      <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors">
                        View Details
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-12 text-center">
              <Package className="mx-auto text-gray-400 mb-4" size={48} />
              <p className="text-gray-600 dark:text-gray-400 text-lg">
                No orders found
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default OrderHistory;

