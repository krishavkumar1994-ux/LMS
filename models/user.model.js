import mongoose from 'mongoose';
import bcrypt from "bcrypt";
const { Schema } = mongoose;
import jwt from "jsonwebtoken";

const userSchema = new Schema({
  fullName: {
    type: String,
    required: true
  },
  username: {
    type: String,
    required: true,
    unique: true
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  password: {
    type: String,
    required: true,
    select: false
  },
  avatar: {
    type: String
  },
  avatarPublicId: {
    type: String
  },
  isEmailVerified: {
    type: Boolean,
    default: false
  },
  refreshToken: {
    type: String
  },
  isActive: {
    type: Boolean,
    default: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
},{timestamps: true});

userSchema.pre('save', async function(next) {
  if(!this.isModified('password')) return 
    await (this.password = bcrypt.hashSync(this.password, 10));    
});

// userSchema.pre('save', function() {
//   if(this.isModified('password')) {              Will not work...
//     this.password = bcrypt.hashSync(this.password, 10);    
//   } return next();
// });

userSchema.methods.comparePassword = function(password) {
  return bcrypt.compareSync(password, this.password);
};

userSchema.methods.generateAccessToken = function() {
  return jwt.sign({
    _id: this._id,
    email: this.email,
    fullName: this.fullName,
    username: this.username
  },
process.env.ACCESS_TOKEN_SECRET,
{ expiresIn: process.env.ACCESS_TOKEN_LIFE })
}

userSchema.methods.generateRefreshToken = function() {
  return jwt.sign({
    _id: this._id
  },
process.env.REFRESH_TOKEN_SECRET,
{ expiresIn: process.env.REFRESH_TOKEN_LIFE })
}

export const User = mongoose.model('User', userSchema);



