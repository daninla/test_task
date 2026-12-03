import { Router } from 'express';
import { register, login } from '../controllers/authController.js';
import { validate } from '../middlewares/validate.mv.js';
import { registerSchema, loginSchema } from '../utils/schemas/index.js';

const router = Router();

router.post('/register', validate(registerSchema), register);
router.post('/login', validate(loginSchema), login);

export default router;