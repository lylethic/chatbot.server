import { Router } from 'express';
import * as controller from '../controllers/analytics';

const router = Router();

router.post('/', controller.createAnalytics);
router.get('/', controller.listAnalytics);
router.get('/:id', controller.getAnalytics);
router.put('/:id', controller.updateAnalytics);
router.delete('/:id', controller.deleteAnalytics);

export default router;
