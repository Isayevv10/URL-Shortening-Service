const express = require("express");
const router = express.Router();
const crudController = require("../controllers/crudController");

router.get("/shorten/:shortCode/stats", crudController.getURLStats);

module.exports = router;
