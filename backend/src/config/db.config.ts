import { connect } from "mongoose"
import { ENV_CONFIG } from "@/config/env.config"
import { logger } from "@/shared/logger.shared"

class Database {
  public static connect() {
    const mongoUrl = ENV_CONFIG.MONGO_URI
    const options = {
      maxPoolSize: 30,
      serverSelectionTimeoutMS: 100000,
    }

    connect(mongoUrl, options)
      .then(() => {
        logger.info("DB connected successfully 🌍")
      })
      .catch((error) => {
        logger.error("Error connecting to DB:", error)
      })
  }
}

export default Database
