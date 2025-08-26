import React from 'react';
import AdminLayout from '../components/AdminLayout';

const AdminDashboard: React.FC = () => {
  return (
    <AdminLayout>
      <div className="p-4">
        <h1 className="text-3xl font-bold mb-4">Admin Dashboard</h1>
        <p>Welcome to the admin dashboard. Use the navigation to manage users, products, orders, and view analytics.</p>
      </div>
    </AdminLayout>
  );
};

export default AdminDashboard;