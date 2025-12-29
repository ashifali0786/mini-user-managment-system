import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import adminOnly from "../middleware/roleMiddleware.js";
import {
  getAllUsers,
  activateUser,
  deactivateUser,
  updateProfile,
  changePassword
} from "../controllers/userController.js";

const router = express.Router();

router.get("/", authMiddleware, adminOnly, getAllUsers);
router.patch("/:id/activate", authMiddleware, adminOnly, activateUser);
router.patch("/:id/deactivate", authMiddleware, adminOnly, deactivateUser);

router.put("/profile", authMiddleware, updateProfile);
router.put("/change-password", authMiddleware, changePassword);

export default router;
