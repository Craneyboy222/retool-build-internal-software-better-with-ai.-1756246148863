import { NextApiRequest, NextApiResponse } from 'next';
import { getUsers, createUser } from '../../services/userService';
import { authenticate } from '../../middleware/auth';

export default authenticate(async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    if (req.method === 'GET') {
      const users = await getUsers();
      return res.status(200).json(users);
    }
    if (req.method === 'POST') {
      const { username, email } = req.body;
      if (!username || !email) {
        return res.status(400).json({ error: 'Username and email required' });
      }
      const newUser = await createUser({ username, email });
      return res.status(201).json(newUser);
    }
    return res.status(405).json({ error: 'Method not allowed' });
  } catch (error) {
    console.error('User error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
})