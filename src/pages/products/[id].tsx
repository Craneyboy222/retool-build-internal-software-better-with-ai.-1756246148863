import React from 'react';
import { NextPage } from 'next';
import { useRouter } from 'next/router';
import { useSelector } from 'react-redux';
import { RootState } from '../../store';
import { ProductDetail } from '../../components/ProductDetail';

const ProductDetailPage: NextPage = () => {
  const router = useRouter();
  const { id } = router.query;
  const product = useSelector((state: RootState) => state.products.items.find(p => p.id === id));

  if (!product) return <p>Loading...</p>;

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold">Product Detail</h1>
      <ProductDetail product={product} />
    </div>
  );
};

export default ProductDetailPage;