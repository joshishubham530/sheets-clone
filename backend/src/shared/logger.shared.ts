import winston from "winston"
import LokiTransport from "winston-loki"
import { ENV_CONFIG } from "@/config/env.config"

const { combine, timestamp, colorize, errors, json } = winston.format

const transports: winston.transport[] = []

// Always log to files
transports.push(
  new winston.transports.File({
    filename: "logs/error.log",
    level: "error",
  }),
  new winston.transports.File({
    filename: "logs/combined.log",
  })
)

// Add Loki ONLY in production and if host is defined
if (
  process.env.NODE_ENV === "production" &&
  ENV_CONFIG.LOKI_LOGGER_HOST
) {
  transports.push(
    new LokiTransport({
      host: ENV_CONFIG.LOKI_LOGGER_HOST,
      labels: {
        app: "Sheets Clone",
        environment: process.env.NODE_ENV,
      },
      json: true,
      batching: true,
      interval: 5,
      replaceTimestamp: true,
      onConnectionError: (err: Error) => {
        // Do not crash app if Loki is unavailable
        console.error("Loki unavailable:", err.message)
      },
    })
  )
}

export const logger = winston.createLogger({
  level: process.env.LOG_LEVEL || "info",
  format: combine(
    timestamp(),
    errors({ stack: true }),
    json()
  ),
  transports,
  exitOnError: false, // prevents crash on transport failure
})

// Console logging only in non-production
if (process.env.NODE_ENV !== "production") {
  logger.add(
    new winston.transports.Console({
      format: combine(
        colorize(),
        timestamp(),
        errors({ stack: true }),
        winston.format.printf(({ level, message, timestamp, stack }) => {
          return `${timestamp} [${level}]: ${stack || message}`
        })
      ),
    })
  )
}
