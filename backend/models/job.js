import mongoose from "mongoose";

const JobSchema = new mongoose.Schema({
    title:{
        type:String,
        required:[true,'job title is required'],
        trim:true,
    },
    description:{
        type:String,
        required:[true,'Description is required'],
    },
    company:{
        type:String,
        required:[true,'company name is required'],
        trim:true,
    },
    location:{
        type:String,
        required:[true,'location is required'],
    },
    salary:{
        type:Number,
        min:[0,'salary cannot be negative'],
    },
    type:{
        type:String,
        enum:['full-time','part-time','contract','internship'],
        default:'full-time',
    },
    isOpen:{
        type:Boolean,
        default:true,
    },
    postedBy:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'User',
        required:true,
    },
    applicants:[{
        type:mongoose.Schema.Types.ObjectId,
        ref:'User',
    }]
}, {timestamps:true}
);

JobSchema.index({title:'text',description:'text'});

export default mongoose.model("Job",JobSchema);
