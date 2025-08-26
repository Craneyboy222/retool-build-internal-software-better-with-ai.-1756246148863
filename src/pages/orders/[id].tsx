import React from 'react';
import { useRouter } from 'next/router';
import { useQuery } from 'react-query';
import { fetchOrder } from '../../lib/api';
import LoadingSpinner from '../../components/LoadingSpinner';
import ErrorDisplay from '../../components/ErrorDisplay';
import OrderDetails from '../../components/OrderDetails';

const OrderDetailPage: React.FC = () => {
  const router = useRouter();
  const { id } = router.query;

  const { data, error, isLoading } = useQuery(['order', id], () => fetchOrder(id as string));

  if (isLoading) return <LoadingSpinner />;
  if (error) return <ErrorDisplay message="Failed to load order details." />;

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Order Details</h1>
      <OrderDetails order={data} />
    </div>
  );
};

export default OrderDetailPage;