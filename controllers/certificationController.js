const Certification = require('../models/Certification');

exports.getCertifications = async (req, res) => {
  try {
    const certs = await Certification.find({ user: req.user._id });
    res.json(certs);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

exports.createCertification = async (req, res) => {
  const { courseName, platform, certificateLink } = req.body;
  try {
    const cert = new Certification({ user: req.user._id, courseName, platform, certificateLink });
    await cert.save();
    res.status(201).json(cert);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

exports.updateCertification = async (req, res) => {
  const { id } = req.params;
  const { completionStatus, certificateLink, completedAt } = req.body;
  try {
    const cert = await Certification.findOneAndUpdate(
      { _id: id, user: req.user._id },
      { completionStatus, certificateLink, completedAt },
      { new: true }
    );
    if (!cert) {
      return res.status(404).json({ message: 'Certification not found' });
    }
    res.json(cert);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

exports.deleteCertification = async (req, res) => {
  const { id } = req.params;
  try {
    const cert = await Certification.findOneAndDelete({ _id: id, user: req.user._id });
    if (!cert) {
      return res.status(404).json({ message: 'Certification not found' });
    }
    res.json({ message: 'Certification deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};