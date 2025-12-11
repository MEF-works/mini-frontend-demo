import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { checkoutApi, Order } from '../api/checkout';
import { Button } from '../components/Button';
import { StatusMessage } from '../components/StatusMessage';

export const CheckoutPage: React.FC = () => {
  const { productId } = useParams<{ productId: string }>();
  const navigate = useNavigate();
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [paymentError, setPaymentError] = useState<string | null>(null);

  useEffect(() => {
    const createOrder = async () => {
      if (!productId) {
        setError('Product ID is required');
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError(null);
        const newOrder = await checkoutApi.createOrder(productId);
        setOrder(newOrder);
      } catch (err: any) {
        setError(err.response?.data?.message || 'Failed to create order');
      } finally {
        setLoading(false);
      }
    };

    createOrder();
  }, [productId]);

  const handleCardPayment = async () => {
    if (!order) return;

    try {
      setProcessing(true);
      setPaymentError(null);
      await checkoutApi.payWithCard(order.id);
    } catch (err: any) {
      setPaymentError(err.response?.data?.message || 'Card payment failed');
    } finally {
      setProcessing(false);
    }
  };

  const handleCryptoPayment = async () => {
    if (!order) return;

    try {
      setProcessing(true);
      setPaymentError(null);
      const updatedOrder = await checkoutApi.payWithCrypto(order.id);
      setOrder(updatedOrder);
      // Navigate to success/order status page
      navigate(`/order/${order.id}`);
    } catch (err: any) {
      setPaymentError(err.response?.data?.message || 'Crypto payment failed');
    } finally {
      setProcessing(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <StatusMessage type="loading" message="Creating order..." />
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <StatusMessage type="error" message={error || 'Order not found'} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 mb-8 text-center">
          Checkout
        </h1>

        <div className="bg-white rounded-lg shadow-md p-8">
          <div className="mb-6">
            <h2 className="text-lg font-semibold text-gray-700 mb-2">
              Order ID
            </h2>
            <p className="text-xl font-mono text-gray-900">{order.id}</p>
          </div>

          {order.product && (
            <div className="mb-6 pb-6 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-700 mb-4">
                Product Summary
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

          {paymentError && (
            <div className="mb-6">
              <StatusMessage type="error" message={paymentError} />
            </div>
          )}

          <div className="space-y-4">
            <Button
              onClick={handleCardPayment}
              disabled={processing}
              variant="primary"
              className="w-full"
            >
              {processing ? 'Processing...' : 'Pay with Card'}
            </Button>

            <Button
              onClick={handleCryptoPayment}
              disabled={processing}
              variant="success"
              className="w-full"
            >
              {processing ? 'Processing...' : 'Pay with Crypto'}
            </Button>
          </div>

          {paymentError && (
            <div className="mt-4 text-center">
              <Button
                onClick={handleCryptoPayment}
                disabled={processing}
                variant="success"
              >
                Switch to Crypto Payment
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

