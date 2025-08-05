import mongoose from 'mongoose';
import validator from 'validator'; // ← חשוב להתקין: npm install validator

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    unique: true,
    required: [true, "Username is required"],
    minlength: [3, "Username must be at least 3 characters"],
    maxlength: [30, "Username must be at most 30 characters"],
    match: [/^[a-zA-Z0-9_]+$/, "Username can only contain letters, numbers, and underscores"]
  },
  firstName: {
    type: String,
    required: [true, "First name is required"],
    match: [/^[a-zA-Z\u0590-\u05FF\s]+$/, "First name must contain only letters"]
  },
  lastName: {
    type: String,
    required: [true, "Last name is required"],
    match: [/^[a-zA-Z\u0590-\u05FF\s]+$/, "Last name must contain only letters"]
  },
  email: {
    type: String,
    required: [true, "Email is required"],
    unique: true,
    lowercase: true,
    validate: [validator.isEmail, "Please provide a valid email"]
  },
  phone: {
    type: String,
    required: [true, "Phone number is required"],
    validate: {
      validator: function (v) {
        return validator.isMobilePhone(v, 'he-IL'); // תומך במספרים ישראליים
      },
      message: "Please provide a valid Israeli phone number"
    }
  },
  password: {
    type: String,
    required: [true, "Password is required"],
    minlength: [6, "Password must be at least 6 characters"],
    validate: {
      validator: function (v) {
        return validator.isStrongPassword(v, {
          minLength: 6,
          minLowercase: 1,
          minUppercase: 1,
          minNumbers: 1,
          minSymbols: 0
        });
      },
      message: "Password must include uppercase, lowercase and a number"
    }
  },
  isAdmin: {
    type: Boolean,
    default: false
  }
});

export default mongoose.model('User', userSchema);