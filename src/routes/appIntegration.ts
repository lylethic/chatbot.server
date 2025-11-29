import { Router } from 'express';
import * as controller from '../controllers/appIntegration';

const router = Router();

router.post('/', controller.createAppIntegration);
router.get('/', controller.listAppIntegrations);
router.get('/:id', controller.getAppIntegration);
router.put('/:id', controller.updateAppIntegration);
router.delete('/:id', controller.deleteAppIntegration);

export default router;
