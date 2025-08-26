import { Request, Response, NextFunction } from 'express';
import { Category } from '../models/Category';
import { ErrorHandler } from '../utils/ErrorHandler';
import { Logger } from '../utils/Logger';

export class CategoryService {
  public async createCategory(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { name } = req.body;
      const existingCategory = await Category.findOne({ where: { name } });
      if (existingCategory) {
        throw new ErrorHandler(400, 'Category already exists');
      }
      const category = new Category();
      category.name = name;
      await category.save();
      Logger.info('Category created successfully');
      res.status(201).json({ message: 'Category created successfully' });
    } catch (error) {
      Logger.error('Error creating category', error);
      next(error);
    }
  }

  public async getCategoryById(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { id } = req.params;
      const category = await Category.findOne({ where: { id } });
      if (!category) {
        throw new ErrorHandler(404, 'Category not found');
      }
      res.status(200).json(category);
    } catch (error) {
      Logger.error('Error fetching category by ID', error);
      next(error);
    }
  }
}
