import mongoose from 'mongoose';

const registrationSchema = new mongoose.Schema({

  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  classId: { type: mongoose.Schema.Types.ObjectId, ref: 'Class', required: true },
  classtitle: { type: mongoose.Schema.Types.String, ref: 'Class', required: true },
  UserPhone: { type: mongoose.Schema.Types.String, ref: 'User' },
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  email: { type: String, required: true},
}, { timestamps: true });

export default mongoose.model('Registration', registrationSchema);
