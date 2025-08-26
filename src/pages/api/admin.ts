import { NextApiRequest, NextApiResponse } from 'next';
import { getAdminData } from '../../services/adminService';
import { authenticate, authorize } from '../../middleware/auth';

export default authenticate(authorize('admin')(async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    if (req.method === 'GET') {
      const adminData = await getAdminData();
      return res.status(200).json(adminData);
    }
    return res.status(405).json({ error: 'Method not allowed' });
  } catch (error) {
    console.error('Admin error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
}))