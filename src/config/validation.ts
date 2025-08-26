import { body, param } from 'express-validator';

export const projectValidation = [
  body('name').isString().withMessage('Project name must be a string'),
  body('description').isString().optional(),
  body('components').isArray().withMessage('Components must be an array')
];

export const idValidation = [
  param('id').isUUID().withMessage('ID must be a valid UUID')
];