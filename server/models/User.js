// server/models/User.js
import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  username:  { type: String,unique:true, required:[true,"userrequired"]},
  firstName: { type: String, required:[true,"firstnamerequired"] },
  lastName:  { type: String, required: [true,"lastnamerequired"] },
  email:     { type: String, required: [true,"phonerequired"] },
  phone:     { type: String, required: [true,"phonerequired"]},
  password:{type:String, required:[true,"passwordrequired"]},
  isAdmin: { type: Boolean, default: false }
});

export default mongoose.model('User', userSchema);
