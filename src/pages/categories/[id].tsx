import React from 'react';
import { useRouter } from 'next/router';
import { useQuery } from 'react-query';
import { fetchCategory } from '../../lib/api';
import LoadingSpinner from '../../components/LoadingSpinner';
import ErrorDisplay from '../../components/ErrorDisplay';
import CategoryDetails from '../../components/CategoryDetails';

const CategoryDetailPage: React.FC = () => {
  const router = useRouter();
  const { id } = router.query;

  const { data, error, isLoading } = useQuery(['category', id], () => fetchCategory(id as string));

  if (isLoading) return <LoadingSpinner />;
  if (error) return <ErrorDisplay message="Failed to load category details." />;

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Category Details</h1>
      <CategoryDetails category={data} />
    </div>
  );
};

export default CategoryDetailPage;