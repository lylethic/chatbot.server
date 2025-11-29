import { Router } from 'express';
import * as controller from '../controllers/knowledge';

const router = Router();

router.post('/', controller.createDoc);
router.get('/', controller.listDocs);
// router.get('/:id', controller.getDoc);
router.put('/:id', controller.updateDoc);
router.delete('/:id', controller.deleteDoc);

export default router;
