import express, { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { checkSchema, validationResult } from 'express-validator';
import { createProduct, getProductById, updateProduct, deleteProduct } from '../services/productService';
import { logger } from '../utils/logger';
import { authenticateToken, authorizeRoles } from '../middleware/authMiddleware';

const router = express.Router();

// Validation schema for product requests
const productValidationSchema = checkSchema({
  name: {
    in: ['body'],
    isString: true,
    errorMessage: 'Product name is required and must be a string.'
  },
  description: {
    in: ['body'],
    isString: true,
    optional: true
  },
  price: {
    in: ['body'],
    isFloat: { options: { gt: 0 } },
    errorMessage: 'Price must be a positive number.'
  }
});

// Error handling middleware
const handleErrors = (err: any, req: Request, res: Response, next: NextFunction) => {
  logger.error(err);
  res.status(500).json({ error: 'Internal Server Error' });
};

// POST /api/products - Create a new product
router.post('/', authenticateToken, authorizeRoles('admin'), productValidationSchema, async (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  try {
    const product = await createProduct(req.body);
    res.status(201).json(product);
  } catch (err) {
    next(err);
  }
});

// GET /api/products/:id - Get product by ID
router.get('/:id', authenticateToken, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const product = await getProductById(req.params.id);
    if (product) {
      res.json(product);
    } else {
      res.status(404).json({ error: 'Product not found' });
    }
  } catch (err) {
    next(err);
  }
});

// PUT /api/products/:id - Update a product
router.put('/:id', authenticateToken, authorizeRoles('admin'), productValidationSchema, async (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  try {
    const updatedProduct = await updateProduct(req.params.id, req.body);
    if (updatedProduct) {
      res.json(updatedProduct);
    } else {
      res.status(404).json({ error: 'Product not found' });
    }
  } catch (err) {
    next(err);
  }
});

// DELETE /api/products/:id - Delete a product
router.delete('/:id', authenticateToken, authorizeRoles('admin'), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const success = await deleteProduct(req.params.id);
    if (success) {
      res.status(204).send();
    } else {
      res.status(404).json({ error: 'Product not found' });
    }
  } catch (err) {
    next(err);
  }
});

router.use(handleErrors);

export default router;
