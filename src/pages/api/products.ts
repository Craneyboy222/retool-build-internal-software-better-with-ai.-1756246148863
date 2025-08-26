import { NextApiRequest, NextApiResponse } from 'next';
import { getProducts, createProduct } from '../../services/productService';
import { authenticate } from '../../middleware/auth';

export default authenticate(async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    if (req.method === 'GET') {
      const products = await getProducts();
      return res.status(200).json(products);
    }
    if (req.method === 'POST') {
      const { name, price } = req.body;
      if (!name || typeof price !== 'number') {
        return res.status(400).json({ error: 'Name and price required' });
      }
      const newProduct = await createProduct({ name, price });
      return res.status(201).json(newProduct);
    }
    return res.status(405).json({ error: 'Method not allowed' });
  } catch (error) {
    console.error('Product error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
})