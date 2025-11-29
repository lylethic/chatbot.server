import { Router } from 'express';
import * as controller from '../controllers/automation';

const router = Router();

router.post('/', controller.createAutomation);
router.get('/', controller.listAutomations);
router.get('/:id', controller.getAutomation);
router.put('/:id', controller.updateAutomation);
router.delete('/:id', controller.deleteAutomation);

export default router;
