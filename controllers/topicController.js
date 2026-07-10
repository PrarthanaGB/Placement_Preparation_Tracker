const Topic = require('../models/Topic');

exports.getTopics = async (req, res) => {
  try {
    const topics = await Topic.find({ user: req.user._id });
    res.json(topics);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

exports.createTopic = async (req, res) => {
  const { name, difficulty } = req.body;
  try {
    const topic = new Topic({ user: req.user._id, name, difficulty });
    await topic.save();
    res.status(201).json(topic);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

exports.updateTopic = async (req, res) => {
  const { id } = req.params;
  const { status, problemsSolved } = req.body;
  try {
    const topic = await Topic.findOneAndUpdate(
      { _id: id, user: req.user._id },
      { status, problemsSolved },
      { new: true }
    );
    if (!topic) {
      return res.status(404).json({ message: 'Topic not found' });
    }
    res.json(topic);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

exports.deleteTopic = async (req, res) => {
  const { id } = req.params;
  try {
    const topic = await Topic.findOneAndDelete({ _id: id, user: req.user._id });
    if (!topic) {
      return res.status(404).json({ message: 'Topic not found' });
    }
    res.json({ message: 'Topic deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};