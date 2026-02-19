import { Router } from 'express';
import state from '../state.js';

const router = Router();

// GET elevator state
router.get('/', (req, res) => {
  res.json({
    currentFloor:    state.currentFloor,
    stops:           state.stops,
    floorsTraversed: state.floorsTraversed,
    requests:        state.requests,
    riders:          state.riders
  });
});

// POST reset elevator state
router.post('/reset', (req, res) => {
  state.currentFloor    = 0;
  state.stops           = 0;
  state.floorsTraversed = 0;
  state.requests        = [];
  state.riders          = [];
  res.json({ message: 'Elevator reset to initial state.' });
});

// PATCH update elevator position/stats (called each step during dispatch)
router.patch('/', (req, res) => {
  const { currentFloor, stops, floorsTraversed } = req.body;
  if (currentFloor    !== undefined) state.currentFloor    = Number(currentFloor);
  if (stops           !== undefined) state.stops           = Number(stops);
  if (floorsTraversed !== undefined) state.floorsTraversed = Number(floorsTraversed);
  res.json({
    currentFloor:    state.currentFloor,
    stops:           state.stops,
    floorsTraversed: state.floorsTraversed
  });
});

export default router;
