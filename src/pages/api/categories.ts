import { NextApiRequest, NextApiResponse } from 'next';
import { getCategories, createCategory } from '../../services/categoryService';
import { authenticate } from '../../middleware/auth';

export default authenticate(async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    if (req.method === 'GET') {
      const categories = await getCategories();
      return res.status(200).json(categories);
    }
    if (req.method === 'POST') {
      const { name } = req.body;
      if (!name) {
        return res.status(400).json({ error: 'Name required' });
      }
      const newCategory = await createCategory({ name });
      return res.status(201).json(newCategory);
    }
    return res.status(405).json({ error: 'Method not allowed' });
  } catch (error) {
    console.error('Category error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
})