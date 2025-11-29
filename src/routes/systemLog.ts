import { Router } from 'express';
import * as controller from '../controllers/systemLog';

const router = Router();

router.post('/', controller.createSystemLog);
router.get('/', controller.listSystemLogs);
router.get('/:id', controller.getSystemLog);
router.put('/:id', controller.updateSystemLog);
router.delete('/:id', controller.deleteSystemLog);

export default router;
