import { Express } from 'express';
import { animalRepo } from '../typeormUtils';

export function createAnimalRoutes(app: Express) {
  app.get('/api/animals', async (req, res) => {
    const animals = await animalRepo.find();

    res.json({ data: animals });
  });

  app.post('/api/animals', async (req, res) => {
    const newAnimal = animalRepo.create(req.body);
    const savedAnimal = await animalRepo.save(newAnimal);

    res.status(201).json({ data: savedAnimal });
  });
}
