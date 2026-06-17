const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please add a name'],
    trim: true
  },
  email: {
    type: String,
    // Email sirf Admin aur Teacher ke liye mandatory hai, students ke liye optional hai
    required: function() { return this.role === 'admin' || this.role === 'teacher'; },
    unique: true,
    sparse: true, // Allows null/missing emails for students without breaking unique index
    match: [
      /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
      'Please add a valid email address'
    ]
  },
  loginID: {
    type: String,
    required: true,
    unique: true,
    trim: true
    // Students ke liye ye "G04-107" hoga, Teachers ke liye "T-5021", Admin ke liye "ADMIN-01"
  },
  password: {
    type: String,
    required: [true, 'Please add a password'],
    minlength: 6,
    select: false // Login ke ilawa normal queries me password return nahi hoga
  },
  role: {
    type: String,
    enum: ['admin', 'teacher', 'student', 'leader'],
    default: 'student'
  },
  status: {
    type: String,
    enum: ['pending', 'active', 'deactivated'],
    default: function() {
      // Teachers register hote hi pending honge, baqi direct active
      return this.role === 'teacher' ? 'pending' : 'active';
    }
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Password hashing middleware before saving (Modern Mongoose - No 'next' callback inside async)
userSchema.pre('save', async function() {
  if (!this.isModified('password')) {
    return; // Safely exit without hanging or crashing
  }
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

// Method to compare entered password with hashed password
userSchema.methods.matchPassword = async function(enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model('User', userSchema);