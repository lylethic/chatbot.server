import { Router } from 'express';
import * as controller from '../controllers/event';

const router = Router();

router.post('/', controller.createEvent);
router.get('/', controller.listEvents);
// router.get('/:id', controller.getEvent);
router.put('/:id', controller.updateEvent);
router.delete('/:id', controller.deleteEvent);

export default router;
