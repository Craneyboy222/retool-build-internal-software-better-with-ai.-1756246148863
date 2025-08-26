import React from 'react';
import { useQuery } from 'react-query';
import { fetchProducts } from '../../lib/api';
import LoadingSpinner from '../../components/LoadingSpinner';
import ErrorDisplay from '../../components/ErrorDisplay';
import ProductList from '../../components/ProductList';
import AdminLayout from '../../components/AdminLayout';

const AdminProductsManagement: React.FC = () => {
  const { data, error, isLoading } = useQuery('products', fetchProducts);

  if (isLoading) return <LoadingSpinner />;
  if (error) return <ErrorDisplay message="Failed to load products." />;

  return (
    <AdminLayout>
      <div className="p-4">
        <h1 className="text-2xl font-bold mb-4">Product Management</h1>
        <ProductList products={data} />
      </div>
    </AdminLayout>
  );
};

export default AdminProductsManagement;