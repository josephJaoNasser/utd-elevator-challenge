import { Router } from 'express';
import state from '../state.js';

const router = Router();

// GET all riders
router.get('/', (req, res) => {
  res.json(state.riders);
});

// POST add a rider (move from requests to riders)
router.post('/', (req, res) => {
  const { id } = req.body;
  if (id === undefined) return res.status(400).json({ error: 'id is required.' });
  const idx = state.requests.findIndex(r => r.id === Number(id));
  if (idx === -1) return res.status(404).json({ error: 'Request not found.' });
  const [person] = state.requests.splice(idx, 1);
  state.riders.push(person);
  res.status(201).json(person);
});

// DELETE a rider by id (drop off)
router.delete('/:id', (req, res) => {
  const id = Number(req.params.id);
  const idx = state.riders.findIndex(r => r.id === id);
  if (idx === -1) return res.status(404).json({ error: 'Rider not found.' });
  const [removed] = state.riders.splice(idx, 1);
  res.json(removed);
});

// DELETE all riders
router.delete('/', (req, res) => {
  state.riders = [];
  res.json({ message: 'All riders cleared.' });
});

export default router;
