import { Router } from 'express';
import * as controller from '../controllers/automationExecution';

const router = Router();

router.post('/', controller.createAutomationExecution);
router.get('/', controller.listAutomationExecutions);
router.get('/:id', controller.getAutomationExecution);
router.put('/:id', controller.updateAutomationExecution);
router.delete('/:id', controller.deleteAutomationExecution);

export default router;
