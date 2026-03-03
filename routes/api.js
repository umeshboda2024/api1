var express = require('express');
var router = express.Router();
var apicontroller =require('../controller/api')

router.get("/" ,apicontroller.apipage)
router.post("/createData" ,apicontroller.createData)
module.exports = router;
