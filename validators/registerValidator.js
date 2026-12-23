import { z } from 'zod';
import { ApiResponse } from '../utils/ApiResponse.js';

const validateSchema = z.object({
  username: z.string().min(3, "Username must be at least 3 characters"),
  email: z.string().email("Invalid email address"),
  fullName: z.string().min(2, "Full name must be at least 2 characters"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

const validateUser = (schema) => (req, res, next) => {
    const result = schema.safeParse(req.body);

    if(!result.success){
        return res.status(400)
        .json(
            new ApiResponse (400, "Validation failed", result.error.errors)
        )
    }

    req.body = result.data;
    next();
}

export { validateUser, validateSchema };