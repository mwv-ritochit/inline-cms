import z, { trim } from "zod";
import dotenv from "dotenv";

dotenv.config();

const envSchema = z.object({
    PROJECT_NAME: z.string().trim().default("Serer"),
    PROJECT_DESC: z.string().trim().default("A tool for inline CMS edit"),
    PORT: z.coerce.number().default(5000),
    MONGO_URI: z.string().trim(). min(1, "MONGO_URI is missing!"),
    CORS_ALLOWED_ORIGINS: z.string().optional().transform((val) => val ? val.split(",") : []),
    CLIENT_URL: z.string().url().min(1, "CLIENT_URL is missing!"),
    COOKIE_SAME_SITE: z.string().optional().transform(v => v === "true"),
    COOKIE_SECURE: z.enum(['lax', 'strict', 'none']).default("lax"),
    ACCESS_TOKEN_SECRET: z.string().trim().min(32, "ACCESS_TOKEN_SECRET must be 32 characters!"),
    REFRESH_TOKEN_SECRET: z.string().trim().min(32, "REFRESH_TOKEN_SECRET must be 32 characters!")
});

export type envType = z.infer<typeof envSchema>;

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
    console.error("Environment variables not configured properly: ", parsed.error);
    process.exit(1);
}

export const env: envType = Object.freeze(parsed.data);