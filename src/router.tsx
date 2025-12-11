import { createBrowserRouter } from 'react-router-dom';
import { ProductsPage } from './pages/ProductsPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { OrderStatusPage } from './pages/OrderStatusPage';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <ProductsPage />,
  },
  {
    path: '/checkout/:productId',
    element: <CheckoutPage />,
  },
  {
    path: '/order/:id',
    element: <OrderStatusPage />,
  },
]);

