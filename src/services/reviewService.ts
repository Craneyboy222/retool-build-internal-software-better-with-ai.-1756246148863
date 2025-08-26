import { Request, Response, NextFunction } from 'express';
import { Review } from '../models/Review';
import { Product } from '../models/Product';
import { ErrorHandler } from '../utils/ErrorHandler';
import { Logger } from '../utils/Logger';

export class ReviewService {
  public async createReview(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { productId, userId, rating, comment } = req.body;
      const product = await Product.findOne({ where: { id: productId } });
      if (!product) {
        throw new ErrorHandler(404, 'Product not found');
      }
      const review = new Review();
      review.productId = productId;
      review.userId = userId;
      review.rating = rating;
      review.comment = comment;
      await review.save();
      Logger.info('Review created successfully');
      res.status(201).json({ message: 'Review created successfully' });
    } catch (error) {
      Logger.error('Error creating review', error);
      next(error);
    }
  }

  public async getReviewsByProductId(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { productId } = req.params;
      const reviews = await Review.find({ where: { productId } });
      res.status(200).json(reviews);
    } catch (error) {
      Logger.error('Error fetching reviews by product ID', error);
      next(error);
    }
  }
}
