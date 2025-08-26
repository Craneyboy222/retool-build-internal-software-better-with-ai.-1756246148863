import React from 'react';
import { NextPage } from 'next';
import { useSelector } from 'react-redux';
import { RootState } from '../store';
import { ProductList } from '../components/ProductList';

const ProductsPage: NextPage = () => {
  const products = useSelector((state: RootState) => state.products.items);

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold">Products</h1>
      <ProductList products={products} />
    </div>
  );
};

export default ProductsPage;