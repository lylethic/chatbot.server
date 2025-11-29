import { Router } from 'express';
import * as controller from '../controllers/userContext';

const router = Router();

router.post('/', controller.createUserContext);
router.get('/', controller.listUserContexts);
router.get('/:id', controller.getUserContext);
router.put('/:id', controller.updateUserContext);
router.delete('/:id', controller.deleteUserContext);

export default router;
