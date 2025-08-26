import React from 'react';
import { useQuery } from 'react-query';
import { fetchOrders } from '../../lib/api';
import LoadingSpinner from '../../components/LoadingSpinner';
import ErrorDisplay from '../../components/ErrorDisplay';
import OrderList from '../../components/OrderList';
import AdminLayout from '../../components/AdminLayout';

const AdminOrdersManagement: React.FC = () => {
  const { data, error, isLoading } = useQuery('orders', fetchOrders);

  if (isLoading) return <LoadingSpinner />;
  if (error) return <ErrorDisplay message="Failed to load orders." />;

  return (
    <AdminLayout>
      <div className="p-4">
        <h1 className="text-2xl font-bold mb-4">Order Management</h1>
        <OrderList orders={data} />
      </div>
    </AdminLayout>
  );
};

export default AdminOrdersManagement;