import Joi from 'joi';

const schemas = {
  Users: Joi.object({
    username: Joi.string().required(),
    email: Joi.string().email().required(),
    password: Joi.string().min(6).required()
  }),
  Projects: Joi.object({
    name: Joi.string().required(),
    userId: Joi.number().required()
  })
  // Add other table schemas
};

export const validateData = (table: string, data: object): void => {
  const schema = schemas[table];
  if (!schema) throw new Error(`Validation schema for ${table} not found`);
  const { error } = schema.validate(data);
  if (error) throw error;
};