import mongoose from "mongoose";
import Application from '../models/application.js';
import asyncHandler from "../utils/asyncHandler.js";
import Job from "../models/job.js";

export const applytoJob = asyncHandler(async (req, res) => {
    const job = await Job.findById(req.params.jobId);

    if (!job || !job.isOpen) {
        return res.status(404).json({ success: false, message: 'Job is not available' });
    }

    if (!req.file) {
        return res.status(400).json({ success: false, message: 'Please upload a resume' });
    }

    try {
        const application = await Application.create({
            job: req.params.jobId,
            applicant: req.user._id,
            resume: req.file.path, // ✅ save file path
        });
        res.json({ success: true, data: application });
    } catch (err) {
        if (err.code === 11000) {
            return res.status(400).json({ success: false, message: 'You have already applied to this job' });
        }
        throw err;
    }
});

export const getMyApplications = asyncHandler(async (req, res) => {
    const application = await Application.find({ applicant: req.user._id })
        .populate('job', 'title company location type salary isOpen')
        .sort({ createdAt: -1 });
    const stats = await Application.getStats(req.user._id);
    res.json({ success: true, data: application, stats });
});

export const updateStatus = asyncHandler(async (req, res) => {
    const { status } = req.body;
    const validStatuses = ['Applied', 'Interview', 'Offer', 'Rejected'];
    if (!validStatuses.includes(status)) {
        return res.status(400).json({ success: false, message: `Status must be one of: ${validStatuses}` });
    }
    const application = await Application.findByIdAndUpdate(req.params.id, { status }, { new: true }).populate('applicant', 'name email');
    if (!application) {
        return res.status(400).json({ success: false, message: 'Application not found' });
    }
    res.json({ success: true, data: application });
});

export const getapplications = asyncHandler(async (req, res) => {
    const { jobId } = req.params;
    const applications = await Application.find({ job: jobId }).populate('applicant', 'name email');
    res.json({ success: true, data: applications });
});