var express = require('express');
var router = express.Router();
const proController = require('../controllers/productos_control');

/* GET home page. */
router.get('/', proController.listar);

module.exports = router;
