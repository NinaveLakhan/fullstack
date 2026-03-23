import express from "express";
import {
  getCart,
  addToCart,
  removeFromCart,
  updateQty,
} from "../controllers/cart.controller.js";
import { protect } from "../middleware/auth.middleware.js";

const router = express.Router();

router.use(protect);

router.get("/", getCart);
router.post("/", addToCart);
router.put("/qty", updateQty);
router.delete("/:productId", removeFromCart);

export default router;

