const createError = require('http-errors');
const express = require('express');
const path = require('path');
const { dbMiddleware} = require('./bin/db');


const indexRouter = require('./routes/index');
//add more handlers here

const app = express();

// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'pug');


app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, 'public')));
app.use(dbMiddleware);
app.use('/', indexRouter);
//add more routes here

// catch 404 and forward to error handler
app.use(function(req, res, next) {
  next(createError(404));
});

// Show friendly errors without exposing stack traces.
app.use(function(err, req, res, next) {
  console.error('Request failed:', err.message);
  const status = err.status || 500;

  res.status(status).render('error', {
    title: status === 404 ? 'Page not found' : 'Something went wrong',
    page: '',
    message: status === 404
      ? 'We could not find that page. Please use the navigation to continue.'
      : 'Something went wrong. Please try again in a moment.'
  });
});

module.exports = app;
