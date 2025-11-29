import { Router } from 'express';
import * as controller from '../controllers/user';
import { requireAuth, requireRole } from '../middleware/auth';

const router = Router();

router.post('/', requireAuth, requireRole('admin'), controller.createUser);
router.get('/', controller.listUsers);
// router.get('/:id', controller.getUser);
router.put('/:id', requireAuth, controller.updateUser);
router.delete('/:id', requireAuth, controller.deleteUser);

export default router;
