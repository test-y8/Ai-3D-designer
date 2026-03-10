import { Router } from 'express';
import { v4 as uuidv4 } from 'uuid';

const router = Router();
const projects: any[] = [];

router.post('/', (req, res) => {
  const { title, description } = req.body;
  const project = { id: uuidv4(), title, description, createdAt: new Date() };
  projects.push(project);
  res.status(201).json(project);
});

router.get('/', (req, res) => {
  res.json(projects);
});

export default router;
