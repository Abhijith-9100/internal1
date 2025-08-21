var express = require('express');
var router = express.Router();
var crtlMain = require('../controllers/main');

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Abhijith 23eg107e08' });
});

module.exports = router;
