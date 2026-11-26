import mongoose from 'mongoose'
import crypto from 'crypto'
import bcrypt from 'bcryptjs'

const BCRYPT_ROUNDS = 12

const UserSchema = new mongoose.Schema({
  name: {
    type: String,
    trim: true,
    required: "Name is required",
  },
  email: {
    type: String,
    trim: true,
    unique: "Email already exists",
    match: [/.+@.+\..+/, "Please fill a valid email address"],
    required: "Email is required",
  },
  created: {
    type: Date,
    default: Date.now,
  },
  updated: {
    type: Date,
    default: Date.now,
  },
  hashed_password: {
    type: String,
    required: "Password is required",
    select: false,
  },
  salt: {
    type: String,
    select: false,
  },
  role: {
    type: String,
    enum: ["user", "admin"],
    default: "user",
  },
});
UserSchema.virtual('password')
 .set(function(password) {
 this._password = password;
   if (typeof password === 'string') {
     this.hashed_password = bcrypt.hashSync(password, BCRYPT_ROUNDS)
     this.salt = undefined
   }
})
.get(function() {
return this._password
 })
UserSchema.path('hashed_password').validate(function() {
 if (this._password !== undefined && (typeof this._password !== 'string' || this._password.length < 6)) {
 this.invalidate('password', 'Password must be at least 6 characters.');
}
 if (this.isNew && !this._password) {
this.invalidate('password', 'Password is required');
 }
}, null);
UserSchema.methods = {
authenticate: function(plainText) {
if (typeof plainText !== 'string' || !plainText) {
  return false
}

if (this.hashed_password?.startsWith('$2')) {
  return bcrypt.compareSync(plainText, this.hashed_password)
}

if (!this.salt || !/^[a-f\d]{40}$/i.test(this.hashed_password || '')) {
  return false
}

const legacyHash = this.encryptPassword(plainText)
const expectedHash = Buffer.from(this.hashed_password, 'hex')
const actualHash = Buffer.from(legacyHash, 'hex')
if (expectedHash.length !== actualHash.length || !crypto.timingSafeEqual(expectedHash, actualHash)) {
  return false
}

this.password = plainText
return true
},
encryptPassword: function(password) {
if (typeof password !== 'string' || !password || !this.salt) return ''
return crypto
.createHmac('sha1', this.salt)
.update(password)
.digest('hex')
}
}
export default mongoose.model('User', UserSchema);
