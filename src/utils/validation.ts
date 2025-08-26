import Joi from 'joi';

export const validateProject = (projectData: any) => {
  const schema = Joi.object({
    name: Joi.string().min(3).required(),
    description: Joi.string().optional(),
    components: Joi.array().items(Joi.object()).required()
  });
  return schema.validate(projectData);
};

export const validateUser = (userData: any) => {
  const schema = Joi.object({
    username: Joi.string().min(3).required(),
    email: Joi.string().email().required(),
    password: Joi.string().min(6).required()
  });
  return schema.validate(userData);
};
