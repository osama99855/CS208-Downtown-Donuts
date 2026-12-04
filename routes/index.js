const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
  res.render('index', { title: 'Downtown Donuts', page: 'home' });
});

router.get('/menu', (req, res) => {
  res.render('menu', { title: 'Our Menu', page: 'menu' });
});

router.get('/about', (req, res) => {
  res.render('about', { title: 'Our Story', page: 'about' });
});

router.get('/comments', (req, res) => {
  res.render('comments', { title: 'Customer Comments', page: 'comments' });
});

module.exports = router;
