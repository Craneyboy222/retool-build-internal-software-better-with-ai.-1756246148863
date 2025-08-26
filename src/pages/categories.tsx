import React from 'react';
import { useQuery } from 'react-query';
import { fetchCategories } from '../lib/api';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorDisplay from '../components/ErrorDisplay';
import CategoryList from '../components/CategoryList';

const CategoriesPage: React.FC = () => {
  const { data, error, isLoading } = useQuery('categories', fetchCategories);

  if (isLoading) return <LoadingSpinner />;
  if (error) return <ErrorDisplay message="Failed to load categories." />;

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Categories</h1>
      <CategoryList categories={data} />
    </div>
  );
};

export default CategoriesPage;