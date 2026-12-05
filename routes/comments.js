const express = require('express');
const router = express.Router();

function renderComments(req, res, status = 200, error = '', draft = {}) {
  const pageNumber = Math.max(1, parseInt(req.query.page, 10) || 1);
  const offset = (pageNumber - 1) * 10;
  const locals = {
    title: 'Customer Comments',
    page: 'comments',
    comments: [],
    pageNumber,
    hasNext: false,
    error,
    draft
  };

  req.db.query(
    'SELECT id, name, message, created_at FROM comments ORDER BY id DESC LIMIT 11 OFFSET ?',
    [offset],
    (err, rows) => {
      if (err) {
        console.error('Could not load comments:', err.code);
        locals.error = 'Comments are temporarily unavailable. Please try again later.';
        return res.status(503).render('comments', locals);
      }
      locals.hasNext = rows.length > 10;
      locals.comments = rows.slice(0, 10);
      res.status(status).render('comments', locals);
    }
  );
}

router.get('/', (req, res) => renderComments(req, res));

router.post('/', (req, res) => {
  const name = typeof req.body.name === 'string' ? req.body.name.trim() : '';
  const message = typeof req.body.message === 'string' ? req.body.message.trim() : '';
  const draft = { name, message };

  if (!name || !message) {
    return renderComments(req, res, 400, 'Please enter your name and a comment.', draft);
  }

  if (name.length > 80 || message.length > 1000) {
    return renderComments(req, res, 400,
      'Names must be 80 characters or fewer and comments 1,000 characters or fewer.', draft);
  }

  // Comments are plain text: reject HTML tags and escape output in Pug.
  if (/[<>]/.test(name) || /[<>]/.test(message)) {
    return renderComments(req, res, 400,
      'Please use plain text without HTML tags or angle brackets.', draft);
  }

  // Placeholders keep user input separate from SQL instructions.
  // MariaDB generates created_at automatically.
  req.db.query(
    'INSERT INTO comments (name, message) VALUES (?, ?)',
    [name, message],
    (err) => {
      if (err) {
        console.error('Could not save comment:', err.code);
        return renderComments(req, res, 503,
          'We could not save your comment. Please try again later.', draft);
      }
      res.redirect(303, '/comments');
    }
  );
});

module.exports = router;
