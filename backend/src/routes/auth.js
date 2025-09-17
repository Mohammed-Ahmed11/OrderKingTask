const express = require('express');
const { body, validationResult } = require('express-validator');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const User = require('../models/user');

const router = express.Router();

// POST /auth/register
router.post('/register',
    body('email').isEmail(),
    body('password').isLength({ min: 6 }),
    async (req, res, next) => {
        try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
        const { email, password } = req.body;
        const existing = await User.findOne({ email });
        if (existing) return res.status(400).json({ message: 'Email already registered' });
        const passwordHash = await bcrypt.hash(password, 10);
        const user = await User.create({ email, passwordHash });
        return res.status(201).json({ id: user._id, email: user.email });
        } catch (err) { next(err); }
    });

// POST /auth/login
router.post('/login',
    body('email').isEmail(),
    body('password').exists(),
    async (req, res, next) => {
        try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
        const { email, password } = req.body;
        const user = await User.findOne({ email });
        if (!user) return res.status(401).json({ message: 'Invalid credentials' });
        const match = await bcrypt.compare(password, user.passwordHash);
        if (!match) return res.status(401).json({ message: 'Invalid credentials' });
        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1h' });
        return res.json({ token, expiresIn: 3600 });
        } catch (err) { next(err); }
    });

// POST /auth/forgot-password
router.post('/forgot-password',
    body('email').isEmail(),
    async (req, res, next) => {
        try {
        const { email } = req.body;
        const user = await User.findOne({ email });
        // Reply with generic message either way
        if (!user) return res.json({ message: 'If an account exists, reset instructions will be sent.' });

        const resetToken = crypto.randomBytes(20).toString('hex');
        user.resetToken = resetToken;
        user.resetExpires = Date.now() + 3600000; // 1 hour
        await user.save();

        // For demo: log link (in production send email)
        console.log(`Password reset link (demo): http://example.com/reset?token=${resetToken}&email=${encodeURIComponent(email)}`);

        return res.json({ message: 'If an account exists, reset instructions will be sent.' });
        } catch (err) { next(err); }
    });

// GET /auth/me
const auth = require('../middleware/auth');
router.get('/me', auth, async (req, res) => {
    res.json({ id: req.user._id, email: req.user.email });
});

module.exports = router;
