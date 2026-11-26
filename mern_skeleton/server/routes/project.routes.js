import express from 'express';
import projectCtrl from '../controllers/project.controller.js';
import authMiddleware, { hasAdminRole } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/api/projects')
  .get(projectCtrl.list)
  .post(authMiddleware, hasAdminRole, projectCtrl.create)
  .delete(authMiddleware, hasAdminRole, projectCtrl.removeAll);

router.route('/api/projects/:id')
  .get(projectCtrl.read)
  .put(authMiddleware, hasAdminRole, projectCtrl.update)
  .delete(authMiddleware, hasAdminRole, projectCtrl.remove);

router.param('id', projectCtrl.projectByID);

export default router;
