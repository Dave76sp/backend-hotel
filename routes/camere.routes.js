const express = require("express");
const router = express.Router();

const camereController = require("../controller/camere.controller");



router.get("/", camereController.getCamere);

router.post("/", camereController.createCamera);

router.get("/:id", camereController.getCameraById);

router.delete("/:id", camereController.deleteCamera);

module.exports = router;