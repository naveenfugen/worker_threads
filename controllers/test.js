const db=require("../config/db");


exports.testdb=async(req,res)=>{
    try{
       const [data]=await db.query("SELECT username FROM users LIMIT 1");
       res.status(200).json({success:true,message:"Data fetched Successfully",data:data[0]})
    }
    catch(err){
        res.status(500).json({message:"Database connection error"})
    }
}