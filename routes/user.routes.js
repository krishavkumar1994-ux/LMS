import { Router } from "express";
import { registerUser } from "../controllers/user.controller.js";
import { validateUser, validateSchema } from "../validators/registerValidator.js";

const router = Router();

router.post("/register", validateUser(validateSchema), registerUser);

export default router;