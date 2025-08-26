import React from 'react';
import { useQuery } from 'react-query';
import { fetchAnalytics } from '../../lib/api';
import LoadingSpinner from '../../components/LoadingSpinner';
import ErrorDisplay from '../../components/ErrorDisplay';
import AnalyticsDashboard from '../../components/AnalyticsDashboard';
import AdminLayout from '../../components/AdminLayout';

const AdminAnalytics: React.FC = () => {
  const { data, error, isLoading } = useQuery('analytics', fetchAnalytics);

  if (isLoading) return <LoadingSpinner />;
  if (error) return <ErrorDisplay message="Failed to load analytics." />;

  return (
    <AdminLayout>
      <div className="p-4">
        <h1 className="text-2xl font-bold mb-4">Analytics</h1>
        <AnalyticsDashboard analytics={data} />
      </div>
    </AdminLayout>
  );
};

export default AdminAnalytics;