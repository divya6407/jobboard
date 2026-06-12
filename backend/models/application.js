import mongoose from "mongoose";

const ApplicationSchema = new mongoose.Schema({
    job: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Job',
        required: true,
    },
    applicant: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    status: {
        type: String,
        enum: ['Applied', 'Interview', 'Offer', 'Rejected'],
        default: 'Applied',
    },
    resume: {          // ✅ replaced coverLetter with resume
        type: String,
        default: '',
    },
}, { timestamps: true });

ApplicationSchema.index({ job: 1, applicant: 1 }, { unique: true });

ApplicationSchema.statics.getStats = async function (userId) {
    return this.aggregate([
        { $match: { applicant: new mongoose.Types.ObjectId(userId) } },
        { $group: { _id: '$status', count: { $sum: 1 } } },
        { $sort: { count: -1 } },
    ]);
};

export default mongoose.model("Application", ApplicationSchema);