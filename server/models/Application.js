import mongoose from 'mongoose';

const applicationSchema = new mongoose.Schema({
  company: { type: String, required: true, trim: true, maxlength: 80 },
  role: { type: String, required: true, trim: true, maxlength: 100 },
  status: {
    type: String,
    enum: ['Applied', 'Interview', 'Offer', 'Rejected'],
    default: 'Applied',
  },
  location: { type: String, trim: true, maxlength: 100, default: '' },
  dateApplied: { type: Date, required: true, default: Date.now },
  notes: { type: String, trim: true, maxlength: 1000, default: '' },
}, { timestamps: true });

applicationSchema.index({ dateApplied: -1 });

export default mongoose.model('Application', applicationSchema);
