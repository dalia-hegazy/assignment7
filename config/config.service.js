import { config } from "dotenv";
import { resolve } from "node:path";

export const NODE_ENV = process.env.NODE_ENV ?? "development";

const envPath = {
    development: ".env.development",
    production: ".env.production"
}

config({path: resolve(`./config/${envPath[NODE_ENV]}`)});

export const port = process.env.PORT ?? 3000;
export const DB_NAME = process.env.DB_NAME ?? "assignment-7";
export const DB_USER = process.env.DB_USER ?? "root";
export const DB_PASSWORD = process.env.DB_PASSWORD ?? "";
export const DB_HOST = process.env.DB_HOST ?? "localhost";