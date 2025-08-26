import React from 'react';
import { useQuery } from 'react-query';
import { fetchUsers } from '../../lib/api';
import LoadingSpinner from '../../components/LoadingSpinner';
import ErrorDisplay from '../../components/ErrorDisplay';
import UserList from '../../components/UserList';
import AdminLayout from '../../components/AdminLayout';

const AdminUsersManagement: React.FC = () => {
  const { data, error, isLoading } = useQuery('users', fetchUsers);

  if (isLoading) return <LoadingSpinner />;
  if (error) return <ErrorDisplay message="Failed to load users." />;

  return (
    <AdminLayout>
      <div className="p-4">
        <h1 className="text-2xl font-bold mb-4">User Management</h1>
        <UserList users={data} />
      </div>
    </AdminLayout>
  );
};

export default AdminUsersManagement;