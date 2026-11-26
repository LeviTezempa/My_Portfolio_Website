import express from "express";
import userCtrl from "../controllers/user.controller.js";
import authCtrl from "../controllers/auth.controller.js";
import authMiddleware, { hasAdminRole } from "../middleware/authMiddleware.js";

const router = express.Router();

router.route("/api/users")
  .get(authMiddleware, hasAdminRole, userCtrl.list)
  .post(userCtrl.create);

router.route("/api/users/:userId")
  .get(authMiddleware, authCtrl.hasAuthorization, userCtrl.read)
  .put(authMiddleware, hasAdminRole, userCtrl.update)
  .delete(authMiddleware, hasAdminRole, userCtrl.remove);

router.param("userId", userCtrl.userByID);

export default router;
