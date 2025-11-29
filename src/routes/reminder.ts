import { Router } from 'express';
import * as controller from '../controllers/reminder';
import { requireAuth } from '../middleware/auth';

const router = Router();

router.post('/', requireAuth, controller.createReminder);
router.get('/', controller.listReminders);
router.get('/:id', controller.getReminder);
router.put('/:id', requireAuth, controller.updateReminder);
router.delete('/:id', requireAuth, controller.deleteReminder);

export default router;
