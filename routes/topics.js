const express = require('express');
const router = express.Router();
const { getTopics, createTopic, updateTopic, deleteTopic } = require('../controllers/topicController');
const auth = require('../middleware/auth');

router.get('/', auth, getTopics);
router.post('/', auth, createTopic);
router.put('/:id', auth, updateTopic);
router.delete('/:id', auth, deleteTopic);

module.exports = router;