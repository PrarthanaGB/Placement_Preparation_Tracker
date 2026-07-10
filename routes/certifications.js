const express = require('express');
const router = express.Router();
const { getCertifications, createCertification, updateCertification, deleteCertification } = require('../controllers/certificationController');
const auth = require('../middleware/auth');

router.get('/', auth, getCertifications);
router.post('/', auth, createCertification);
router.put('/:id', auth, updateCertification);
router.delete('/:id', auth, deleteCertification);

module.exports = router;