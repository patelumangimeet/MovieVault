const express = require("express");
const controller = require("../controllers/review");
const authenticateWithJwt = require("../middleware/authenticateWithJwt");
const validateMongoId = require("../middleware/validateMongoId");

const router = express.Router();

router.get("/", controller.getAll);
router.get("/:id", validateMongoId("id"), controller.getById);
router.post("/", authenticateWithJwt, controller.create);
router.put("/:id", authenticateWithJwt, validateMongoId("id"), controller.update);
router.delete("/:id", authenticateWithJwt, validateMongoId("id"), controller.delete);

module.exports = router;
