const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  // Profile fields
  firstName: { type: String, trim: true },
  lastName: { type: String, trim: true },
  bio: { type: String, maxlength: 500 },
  linkedinUrl: { type: String, trim: true },
  githubUrl: { type: String, trim: true },
  portfolioUrl: { type: String, trim: true },
  avatar: { type: String }, // URL to avatar image
  phone: { type: String, trim: true },
  location: { type: String, trim: true },
  skills: [{ type: String }],
  experience: { type: String, enum: ['Fresher', '1-2 years', '2-3 years', '3-5 years', '5+ years'] },
  targetRole: { type: String, trim: true },
  preferredCompanies: [{ type: String }],
  createdAt: { type: Date, default: Date.now },
  lastLogin: { type: Date }
});

// Hash password before saving
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// Method to compare password
userSchema.methods.comparePassword = async function(candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

// Virtual for full name
userSchema.virtual('fullName').get(function() {
  if (this.firstName && this.lastName) {
    return `${this.firstName} ${this.lastName}`;
  }
  return this.username;
});

module.exports = mongoose.model('User', userSchema);