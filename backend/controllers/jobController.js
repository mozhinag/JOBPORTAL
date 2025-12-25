import mongoose from "mongoose";
import Job from "../models/jobModel.js";
import expressAsyncHandler from 'express-async-handler'

//desc get All
//route get /api/jobs
//Access public

export const getAllData = expressAsyncHandler(async (req, res) => {
  const jobs = await Job.find().sort({ postedAt: -1 }); // ✅ latest first

  res.status(200).json({
    success: true,
    count: jobs.length,
    jobs,
  });
});
//desc Add Data
//route post /api/jobs
//Access public

export const addData = expressAsyncHandler(async (req, res) => {
  const { company, title, location, description, type, apply } = req.body;


  if (!company || !title) {
    return res.status(400).json({
      success: false,
      message: 'Company and Title are required',
    });
  }

  // ✅ Create job
  const job = await Job.create({
    company,
    title,
    location,
    description,
    type,
    apply,
  });

  res.status(201).json({
    success: true,
    message: 'Job posted successfully',
    job,
  });
});

//desc update Data
//route put/api/jobs
//access public


export const updateData = expressAsyncHandler(async (req, res) => {
  const { id } = req.params;

  // check request body
  if (!req.body || Object.keys(req.body).length === 0) {
    return res.status(400).json({
      success: false,
      message: 'No fields to update',
    });
  }

  // update data
  const updatedJob = await Job.findByIdAndUpdate(id, req.body, {
    new: true,
    runValidators: true,
  });

  if (!updatedJob) {
    return res.status(404).json({
      success: false,
      message: 'Data not found',
    });
  }

  res.status(200).json({
    success: true,
    message: 'Data updated successfully',
    data: updatedJob,
  });
});

export const deleteData = expressAsyncHandler(async (req, res) => {
  const { id } = req.params;

  const deletedJob = await Job.findByIdAndDelete(id);

  if (!deletedJob) {
    return res.status(404).json({
      success: false,
      message: 'Data not found',
    });
  }

  res.status(200).json({
    success: true,
    message: 'Data deleted successfully',
  });
});
