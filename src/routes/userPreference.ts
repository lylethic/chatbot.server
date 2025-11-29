import { Router } from 'express';
import * as controller from '../controllers/userPreference';

const router = Router();

router.post('/', controller.createUserPreference);
router.get('/', controller.listUserPreferences);
router.get('/:id', controller.getUserPreference);
// router.put('/:id', controller.updateUserPreference);
// router.delete('/:id', controller.deleteUserPreference);

export default router;
