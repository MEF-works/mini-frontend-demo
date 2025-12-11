import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { checkoutApi, Order } from '../api/checkout';
import { StatusMessage } from '../components/StatusMessage';
import { Button } from '../components/Button';
import { useNavigate } from 'react-router-dom';

export const OrderStatusPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchOrder = async () => {
      if (!id) {
        setError('Order ID is required');
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError(null);
        const orderData = await checkoutApi.getOrder(id);
        setOrder(orderData);
      } catch (err: any) {
        setError(err.response?.data?.message || 'Failed to load order');
      } finally {
        setLoading(false);
      }
    };

    fetchOrder();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <StatusMessage type="loading" message="Loading order status..." />
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <StatusMessage type="error" message={error || 'Order not found'} />
          <Button
            onClick={() => navigate('/')}
            variant="secondary"
            className="mt-4"
          >
            Back to Products
          </Button>
        </div>
      </div>
    );
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'paid':
        return 'text-green-600 bg-green-50 border-green-200';
      case 'failed':
        return 'text-red-600 bg-red-50 border-red-200';
      case 'pending':
        return 'text-yellow-600 bg-yellow-50 border-yellow-200';
      default:
        return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 mb-8 text-center">
          Order Status
        </h1>

        <div className="bg-white rounded-lg shadow-md p-8">
          <div className="mb-6">
            <h2 className="text-lg font-semibold text-gray-700 mb-2">
              Order ID
            </h2>
            <p className="text-xl font-mono text-gray-900">{order.id}</p>
          </div>

          <div className="mb-6">
            <h2 className="text-lg font-semibold text-gray-700 mb-2">
              Status
            </h2>
            <div
              className={`inline-block px-4 py-2 rounded-lg border font-semibold ${getStatusColor(
                order.status
              )}`}
            >
              {order.status.toUpperCase()}
            </div>
          </div>

          {order.paymentMethod && (
            <div className="mb-6">
              <h2 className="text-lg font-semibold text-gray-700 mb-2">
                Payment Method
              </h2>
              <p className="text-xl text-gray-900 capitalize">
                {order.paymentMethod}
              </p>
            </div>
          )}

          {order.product && (
            <div className="mb-6 pb-6 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-700 mb-4">
                Product
              </h2>
              <div className="flex items-start gap-4">
                {order.product.image && (
                  <img
                    src={order.product.image}
                    alt={order.product.name}
                    className="w-24 h-24 object-cover rounded-lg"
                  />
                )}
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900 mb-1">
                    {order.product.name}
                  </h3>
                  <p className="text-2xl font-bold text-blue-600">
                    ${order.product.price.toFixed(2)}
                  </p>
                </div>
              </div>
            </div>
          )}

          {order.status === 'paid' && (
            <div className="mb-6">
              <StatusMessage
                type="success"
                message="Payment confirmed! Your order has been processed."
              />
            </div>
          )}

          <div className="text-center">
            <Button onClick={() => navigate('/')} variant="secondary">
              Back to Products
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

