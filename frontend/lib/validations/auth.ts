import {z} from "zod";

export const authSchemaSignUp =
    z.object({
        email: z
            .email('Invalid email address')
            .min(1, "Email is required"),
        password: z
            .string()
            .min(6, 'Password must be at least 6 characters')
            .max(20, 'Password must be at least 20 characters')
            .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
            .regex(/[a-z]/, "Password must contain at least one lowercase letter")
            .regex(/[^A-Za-z0-9]/, "Password must contain at least one special character"),
        confirmPassword: z
            .string()
    }).refine((data) => data.password === data.confirmPassword, {
        message: "Passwords don't match",
        path: ["confirmPassword"],
    });


export type authSchemaSignUpType = z.infer<typeof authSchemaSignUp>

export const authSchemaLogin =
    z.object({
        email: z
            .email('Invalid email address')
            .min(1, "Email is required"),
        password: z
            .string()
            .min(6, 'Password must be at least 6 characters')
            .max(20, 'Password must be at least 20 characters')
    })


export type authSchemaLoginType = z.infer<typeof authSchemaLogin>