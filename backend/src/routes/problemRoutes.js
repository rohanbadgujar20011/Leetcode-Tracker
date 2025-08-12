import { Router } from 'express';
import {
  createProblem,
  getProblems,
  getProblemById,
  updateProblem,
  deleteProblem,
  getProblemStats,
} from '../controllers/problemController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = Router();

router.post('/', protect, createProblem);
router.get('/', protect, getProblems);
router.get('/:id', protect, getProblemById);
router.put('/:id', protect, updateProblem);
router.delete('/:id', protect, deleteProblem);
router.get('/me/stats/summary', protect, getProblemStats);

export default router;


