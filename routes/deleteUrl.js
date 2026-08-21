const express = require("express");
const router = express.Router();
const crudController = require("../controllers/crudController");

router.delete("/shorten/:shortCode", crudController.deleteURL);

module.exports = router;
