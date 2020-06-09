const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const roles = ['Admin', 'Pharmacist', 'Cashier', 'Inventory Manager'];
const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, index: true },
    password: { type: String, required: true, minlength: 8, select: false },
    role: { type: String, enum: roles, default: 'Cashier', index: true },
    branch: { type: mongoose.Schema.Types.ObjectId, ref: 'Branch' },
    permissions: [{ type: String }],
    isActive: { type: Boolean, default: true },
    lastLogin: Date,
  },
  { timestamps: true }
);

userSchema.pre('save', async function hash(next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});
userSchema.methods.matchPassword = function matchPassword(password) {
  return bcrypt.compare(password, this.password);
};
module.exports = mongoose.model('User', userSchema);
