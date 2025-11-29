import { Router } from 'express';
import * as controller from '../controllers/notification';
import { requireAuth } from '../middleware/auth';

const router = Router();

router.post('/', requireAuth, controller.createNotification);
router.get('/', requireAuth, controller.listNotifications);
router.patch('/:id/read', requireAuth, controller.readNotification);

export default router;
