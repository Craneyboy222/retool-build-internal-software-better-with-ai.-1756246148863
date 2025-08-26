import React from 'react';
import { NextPage } from 'next';
import { useSelector } from 'react-redux';
import { RootState } from '../store';
import { DashboardOverview } from '../components/DashboardOverview';

const DashboardPage: NextPage = () => {
  const user = useSelector((state: RootState) => state.auth.user);
  const analytics = useSelector((state: RootState) => state.analytics.data);

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold">Dashboard</h1>
      <p className="text-lg mt-2">Welcome back, {user?.name}</p>
      <DashboardOverview analytics={analytics} />
    </div>
  );
};

export default DashboardPage;