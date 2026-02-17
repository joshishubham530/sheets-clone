import { Application } from "express"
import { readdirSync } from "fs"
import path from "path"
import { logger } from "@/shared/logger.shared"

export default class Router {
  public static setupRoutes(app: Application) {
    const files = readdirSync(path.join(__dirname, "..", "routes"), {
      withFileTypes: true,
    })
    for (const file of files) {
      if (file.isFile()) {
        const routePath = path.join(__dirname, "..", "routes", file.name)
        const router = require(routePath)
        const apiPathName = `/api/v1/${file.name?.split(".")?.[0]}`
        app.use(apiPathName, router.default)
        logger.info(`API Route Registered: ${apiPathName}`)
      }
    }
  }
}
