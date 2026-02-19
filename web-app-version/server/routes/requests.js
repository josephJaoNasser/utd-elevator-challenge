import { Router } from 'express';
import state from '../state.js';

const router = Router();

// GET all requests
router.get('/', (req, res) => {
  res.json(state.requests);
});

// POST add a new request
router.post('/', (req, res) => {
  const { name, currentFloor, dropOffFloor } = req.body;
  if (name === undefined || currentFloor === undefined || dropOffFloor === undefined) {
    return res.status(400).json({ error: 'name, currentFloor, and dropOffFloor are required.' });
  }
  const person = { id: Date.now(), name, currentFloor: Number(currentFloor), dropOffFloor: Number(dropOffFloor) };
  state.requests.push(person);
  res.status(201).json(person);
});

// DELETE a specific request by id
router.delete('/:id', (req, res) => {
  const id = Number(req.params.id);
  const idx = state.requests.findIndex(r => r.id === id);
  if (idx === -1) return res.status(404).json({ error: 'Request not found.' });
  const [removed] = state.requests.splice(idx, 1);
  res.json(removed);
});

// DELETE all requests
router.delete('/', (req, res) => {
  state.requests = [];
  res.json({ message: 'All requests cleared.' });
});

export default router;
