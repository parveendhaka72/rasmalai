const express = require('express');
const helloWorld = require("../controllers/server.controllers");

const router = express.Router();
router.get('/', helloWorld);

module.exports = router;