const express = require("express");
const router = express.Router();
const crudController = require("../controllers/crudController");

router.put("/shorten/:url", crudController.updateShortURL);

module.exports = router;
