import job from '../models/job.js';
import Job from '../models/job.js';
import asyncHandler from '../utils/asyncHandler.js';

export const getJobs = asyncHandler(async (req,res)=>{
    const {type,location,keyword,page=1,limit=10}=req.query;
    const filter ={isOpen:true}
    if(type) filter.type=type;
    if(location) filter.location=location;
    if(keyword) filter.$text={$search:keyword};

    const total= await Job.countDocuments(filter);
    const jobs= await Job.find(filter).populate('postedBy','name')
    .sort({createdAt:-1})
    .skip((page-1)*Number(limit))
    .limit(Number(limit))
    .lean();


    res.json({success:true,total,page:Number(page),data:jobs});
});

export const createJob = asyncHandler(async (req,res)=>{
     req.body.postedBy = req.user.id;

     const job = await Job.create(req.body);
     res.status(201).json({success:true,data:job});
});


export const getJob = asyncHandler(async(req,res)=>{
    const job = await Job.findById(req.params.id).populate('postedBy','name email');
    if(!job){
        return res.status(404).json({success:false,message:'job not found'});
    }
    res.json({success:true,data:job});
});

export const updateJob = asyncHandler(async(req,res)=>{
    let job = await Job.findById(req.params.id);
    if(!job){
        return res.status(404).json({
            success:false,
            message:'Job not found'
        });
    }
    if(job.postedBy.toString()!==req.user.id){
        return res.status(403).json({
            success:false,
            message:'You can only edit jobs you posted'
        });
    }
    job = await Job.findByIdAndUpdate(req.params.id,req.body,{
        new:true,
        runValidators:true,
    });

    res.json({success:true, data:job});
});

export const deleteJob = asyncHandler(async(req,res)=>{
    const job = await Job.findById(req.params.id);
    if(!job){
        return res.status(404).json({success:false,message:'job not found'});
    }
    if(job.postedBy.toString()!==req.user.id){
        return res.status(403).json({success:false,message:'you can delete job that are posted by you'});
    }

    await job.deleteOne();
    /*job = await Job.findByIdAndDelete(req.params.id,{
        new:true,
        runValidators:true,
    });*/
    res.json({success:true,message:'job deleted successfully'});

});


export const getMyJobs =asyncHandler(async(req,res)=>{
    const jobs = await Job.find({postedBy: req.user.id}).sort({createdAt:-1});
    if(!jobs) return res.status(404).json({success:false,message:'no job is found'});
    res.status(200).json({success:true,data:jobs})
})
