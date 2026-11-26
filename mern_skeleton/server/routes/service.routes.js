import express from "express";
import serviceCtrl from "../controllers/service.controller.js";
import authMiddleware, { hasAdminRole } from "../middleware/authMiddleware.js";

const router = express.Router();

router.route("/api/services")
  .get(serviceCtrl.list)
  .post(authMiddleware, hasAdminRole, serviceCtrl.create)
  .delete(authMiddleware, hasAdminRole, serviceCtrl.removeAll);

router.route("/api/services/:id")
  .get(serviceCtrl.read)
  .put(authMiddleware, hasAdminRole, serviceCtrl.update)
  .delete(authMiddleware, hasAdminRole, serviceCtrl.remove);

router.param("id", serviceCtrl.serviceByID);

export default router;
