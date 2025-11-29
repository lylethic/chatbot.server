import { Router } from 'express';
import * as controller from '../controllers/role';
import { requireAuth } from '../middleware/auth';

const router = Router();

router.post('/', controller.createRoleAsync);
router.get('/', controller.getRolesAsync);
router.get('/:id', controller.getRoleByIdAsync);
router.put('/:id', requireAuth, controller.updateRoleAsync);
router.delete('/:id', requireAuth, controller.deleteRoleAsync);
export default router;
