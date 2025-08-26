import React from 'react';
import { NextPage } from 'next';
import { useSelector } from 'react-redux';
import { RootState } from '../store';
import { OrderList } from '../components/OrderList';

const OrdersPage: NextPage = () => {
  const orders = useSelector((state: RootState) => state.orders.items);

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold">Orders</h1>
      <OrderList orders={orders} />
    </div>
  );
};

export default OrdersPage;