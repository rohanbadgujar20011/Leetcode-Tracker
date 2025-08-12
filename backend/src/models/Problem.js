import mongoose from 'mongoose';

const SolutionSchema = new mongoose.Schema(
  {
    language: { type: String, required: true },
    code: { type: String, required: true },
  },
  { _id: false }
);

const ProblemSchema = new mongoose.Schema(
  {
    owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', index: true, required: true },
    problemNumber: { type: Number, required: true },
    title: { type: String, required: true },
    solutions: { type: [SolutionSchema], default: [] },
    notes: { type: String, default: '' },
    difficulty: {
      type: String,
      enum: ['easy', 'medium', 'hard'],
      default: 'easy',
      lowercase: true,
      trim: true,
    },
    dateSolved: { type: Date, default: Date.now },
    solved: { type: Boolean, default: false },
    needsReview: { type: Boolean, default: false },
  },
  { timestamps: true }
);

// Ensure uniqueness per user instead of global unique number
ProblemSchema.index({ owner: 1, problemNumber: 1 }, { unique: true });

export default mongoose.model('Problem', ProblemSchema);


