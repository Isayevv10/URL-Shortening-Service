const express = require("express");
const router = express.Router();
const crudController = require("../controllers/crudController");

router.get("/shorten/:url", crudController.retrieveOriginalURL);

module.exports = router;
