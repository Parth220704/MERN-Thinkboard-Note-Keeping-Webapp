import ratelimit from "../src/config/upstash.js";

const ratelimiter = async(req,res,next)=>{
    try
    {
        const {success} = await ratelimit.limit("my-limit-key") //give user id if use authentication

        if(!success)
        {
           return res.status(429).json({message:"Too many request"});
        }
        next();
    }
    catch(e)
    {
        console.log("Error in middleware : ",e);
        next(e);
    }
};

export default ratelimiter;