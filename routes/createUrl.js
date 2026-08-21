const express = require("express");
const router = express.Router();
const crudController = require("../controllers/crudController");

router.post("/shorten", crudController.createController);

module.exports = router;
