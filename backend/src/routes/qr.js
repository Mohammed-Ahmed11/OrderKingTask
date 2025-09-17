const express = require('express');
const auth = require('../middleware/auth');
const { getCurrentUuid } = require('../utils/qrGenerator');

const router = express.Router();

// GET /qr/current - protected
router.get('/current', auth, async (req, res) => {
    res.json({ uuid: getCurrentUuid() });
});

module.exports = router;
