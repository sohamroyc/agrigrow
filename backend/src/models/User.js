const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true, minlength: 6 },
  phone: { type: String },
  location: {
    state: { type: String, default: '' },
    district: { type: String, default: '' },
    lat: Number,
    lon: Number,
  },
  cropTypes: [{ type: String }],
  soilType: { type: String, enum: ['Sandy', 'Clay', 'Loamy', 'Silt', 'Peat', 'Chalky', ''], default: '' },
  farmSizeAcres: { type: Number, default: 0 },
  preferredLanguage: { type: String, enum: ['en', 'hi', 'bn'], default: 'en' },
  profileImage: { type: String, default: '' },
  isVerified: { type: Boolean, default: false },
}, { timestamps: true });

// Hash password before save
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  const salt = await bcrypt.genSalt(12);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

userSchema.methods.comparePassword = async function (candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

// Remove password from JSON output
userSchema.methods.toJSON = function () {
  const obj = this.toObject();
  delete obj.password;
  return obj;
};

module.exports = mongoose.model('User', userSchema);
