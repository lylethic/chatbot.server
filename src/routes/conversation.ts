import { Router } from 'express';
import * as controller from '../controllers/conversation';

const router = Router();

router.post('/', controller.createConversation);
router.get('/', controller.listConversations);
// router.get('/:id', controller.getConversation);
router.put('/:id', controller.updateConversation);
router.delete('/:id', controller.deleteConversation);

export default router;
