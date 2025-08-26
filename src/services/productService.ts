import { Request, Response, NextFunction } from 'express';
import { Pool } from 'pg';
import Auth0 from 'auth0';
import { validate } from 'jsonschema';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

const auth0 = new Auth0.ManagementClient({
  domain: process.env.AUTH0_DOMAIN,
  clientId: process.env.AUTH0_CLIENT_ID,
  clientSecret: process.env.AUTH0_CLIENT_SECRET,
});

interface Project {
  id: string;
  name: string;
  description: string;
  userId: string;
}

const projectSchema = {
  type: 'object',
  properties: {
    name: { type: 'string', minLength: 1 },
    description: { type: 'string' },
  },
  required: ['name'],
};

export const createProject = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const validationResult = validate(req.body, projectSchema);
    if (!validationResult.valid) {
      return res.status(400).json({ errors: validationResult.errors.map(e => e.stack) });
    }

    const { name, description } = req.body;
    const userId = req.user.sub;

    const result = await pool.query(
      'INSERT INTO Projects (name, description, userId) VALUES ($1, $2, $3) RETURNING *',
      [name, description, userId]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error('Error creating project:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

export const getProject = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const result = await pool.query('SELECT * FROM Projects WHERE id = $1', [id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Project not found' });
    }
    res.status(200).json(result.rows[0]);
  } catch (error) {
    console.error('Error fetching project:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

export const updateProject = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const validationResult = validate(req.body, projectSchema);
    if (!validationResult.valid) {
      return res.status(400).json({ errors: validationResult.errors.map(e => e.stack) });
    }

    const { name, description } = req.body;
    const result = await pool.query(
      'UPDATE Projects SET name = $1, description = $2 WHERE id = $3 RETURNING *',
      [name, description, id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Project not found' });
    }
    res.status(200).json(result.rows[0]);
  } catch (error) {
    console.error('Error updating project:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

export const deleteProject = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const result = await pool.query('DELETE FROM Projects WHERE id = $1 RETURNING *', [id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Project not found' });
    }
    res.status(204).send();
  } catch (error) {
    console.error('Error deleting project:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

export const authenticateUser = async (req: Request, res: Response, next: NextFunction) => {
  try {
    // test implementation for authentication
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) {
      return res.status(401).json({ error: 'Unauthorized' });
    }
    const user = await auth0.getUser({ id: token });
    if (!user) {
      return res.status(401).json({ error: 'Unauthorized' });
    }
    req.user = user;
    next();
  } catch (error) {
    console.error('Error authenticating user:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};