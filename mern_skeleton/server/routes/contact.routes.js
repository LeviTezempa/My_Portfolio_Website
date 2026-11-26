import express from 'express';
import contactCtrl from '../controllers/contact.controller.js';
import authMiddleware, { hasAdminRole } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/api/contacts')
  .get(authMiddleware, hasAdminRole, contactCtrl.list)
  .post(contactCtrl.create)
  .delete(authMiddleware, hasAdminRole, contactCtrl.removeAll);

router.route('/api/contacts/:id')
  .get(authMiddleware, hasAdminRole, contactCtrl.read)
  .put(authMiddleware, hasAdminRole, contactCtrl.update)
  .delete(authMiddleware, hasAdminRole, contactCtrl.remove);

router.param('id', contactCtrl.contactByID);

export default router;
