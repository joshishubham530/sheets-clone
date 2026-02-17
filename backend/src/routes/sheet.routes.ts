import express from "express";
import SheetController from "@/controllers/sheet.controller";
import { authMiddleware } from "@/middlewares/auth.middleware";

const router = express.Router();

router.use(authMiddleware); // Protect all sheet routes

router.post("/", authMiddleware, SheetController.createSheet);
router.get("/", authMiddleware, SheetController.getSheets);
router.get("/shared/with-me", authMiddleware, SheetController.getSharedWithMe);
router.get("/users/all", authMiddleware, SheetController.getAllUsers);
router.get("/:id", authMiddleware, SheetController.getSheetById);
router.put("/:id", authMiddleware, SheetController.updateSheet);
router.delete("/:id", authMiddleware, SheetController.deleteSheet);
router.post("/:id/share", authMiddleware, SheetController.shareSheet);
router.get("/:id/history/:row/:col", authMiddleware, SheetController.getHistory);
router.post("/:id/add-rows", authMiddleware, SheetController.addRows);
router.post("/:id/add-columns", authMiddleware, SheetController.addColumns);
router.post("/:id/save", authMiddleware, SheetController.saveSheet);

export default router;
