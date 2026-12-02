import mongoose from 'mongoose';

const counterSchema = new mongoose.Schema({
  _id: { type: String, required: true },
  seq: { type: Number, default: 0 },
});

const Counter =
  mongoose.models.Counter || mongoose.model('Counter', counterSchema);

/**
 * Generates an atomic, human-readable student identifier (e.g., STU-2026-0001)
 * scoped per calendar year using MongoDB's findOneAndUpdate $inc operation.
 */
export const generateStudentId = async () => {
  const year = new Date().getFullYear();
  const counterKey = `student_${year}`;

  const counter = await Counter.findOneAndUpdate(
    { _id: counterKey },
    { $inc: { seq: 1 } },
    { returnDocument: 'after', upsert: true }
  );

  const paddedSequence = String(counter.seq).padStart(4, '0');
  return `STU-${year}-${paddedSequence}`;
};
