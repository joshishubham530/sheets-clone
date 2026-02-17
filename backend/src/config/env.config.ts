import dotenv from "dotenv"

dotenv.config()

const ENV_CONFIG = {
  NODE_ENV: process.env.NODE_ENV || "prod",
  PORT: process.env.PORT || 8000,
  MONGO_URI: process.env.MONGO_URI || "mongodb://127.0.0.1:27017/sheets_clone",
  JWT_SECRET: process.env.JWT_SECRET || "supersecretkey",
  LOKI_LOGGER_HOST: process.env.LOKI_LOGGER_HOST || "http://localhost:3100",
  LOKI_LOGGER_USERNAME: process.env.LOKI_LOGGER_USERNAME || "admin",
  LOKI_LOGGER_PASSWORD: process.env.LOKI_LOGGER_PASSWORD || "admin",
}

export { ENV_CONFIG }
