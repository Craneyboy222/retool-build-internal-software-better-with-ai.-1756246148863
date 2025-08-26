import express, { Request, Response, NextFunction } from 'express';
import { checkSchema, validationResult } from 'express-validator';
import { verifyToken } from '../middleware/auth';
import { isAuthorized } from '../middleware/roles';
import { createOrder, getOrderById, updateOrder, deleteOrder } from '../controllers/orders';
import { logError } from '../middleware/logging';

const router = express.Router();

// Validation schema for order creation and update
const orderSchema = checkSchema({
  productId: {
    in: ['body'],
    isInt: true,
    toInt: true,
    errorMessage: 'Product ID must be an integer'
  },
  quantity: {
    in: ['body'],
    isInt: true,
    toInt: true,
    errorMessage: 'Quantity must be an integer'
  },
  userId: {
    in: ['body'],
    isInt: true,
    toInt: true,
    errorMessage: 'User ID must be an integer'
  }
});

// Middleware for handling validation errors
const handleValidationErrors = (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

// POST /api/orders - Create a new order
router.post('/', verifyToken, isAuthorized(['admin', 'user']), orderSchema, handleValidationErrors, async (req: Request, res: Response) => {
  try {
    const order = await createOrder(req.body);
    res.status(201).json(order);
  } catch (error) {
    logError(error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// GET /api/orders/:id - Retrieve an order by ID
router.get('/:id', verifyToken, isAuthorized(['admin', 'user']), async (req: Request, res: Response) => {
  try {
    const order = await getOrderById(parseInt(req.params.id, 10));
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }
    res.json(order);
  } catch (error) {
    logError(error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// PUT /api/orders/:id - Update an order by ID
router.put('/:id', verifyToken, isAuthorized(['admin']), orderSchema, handleValidationErrors, async (req: Request, res: Response) => {
  try {
    const updatedOrder = await updateOrder(parseInt(req.params.id, 10), req.body);
    if (!updatedOrder) {
      return res.status(404).json({ error: 'Order not found' });
    }
    res.json(updatedOrder);
  } catch (error) {
    logError(error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// DELETE /api/orders/:id - Delete an order by ID
router.delete('/:id', verifyToken, isAuthorized(['admin']), async (req: Request, res: Response) => {
  try {
    const success = await deleteOrder(parseInt(req.params.id, 10));
    if (!success) {
      return res.status(404).json({ error: 'Order not found' });
    }
    res.status(204).send();
  } catch (error) {
    logError(error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

export default router;
