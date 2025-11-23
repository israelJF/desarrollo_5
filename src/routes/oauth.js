// src/routes/oauth.js
const express = require('express');
const passport = require('passport');
const jwt = require('jsonwebtoken');
const router = express.Router();

router.get('/google', passport.authenticate('google', { scope: ['profile','email'] }));

router.get('/google/callback',
  passport.authenticate('google', { session: false, failureRedirect: '/login' }),
  (req, res) => {
    // usuario en req.user -> crear JWT y redirigir al frontend con token
    const payload = { id: req.user._id, email: req.user.email };
    const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '2h' });
    // Redirigir al frontend con token (ej: como query param)
    res.redirect(`${process.env.FRONTEND_URL}/oauth-success?token=${token}`);
  }
);
module.exports = router;
