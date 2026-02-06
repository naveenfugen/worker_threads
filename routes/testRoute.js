const testing=require("../controllers/test");


const express=require("express");
const router=express.Router();



router.get("/testdb",testing.testdb)
router.post("/gg",async(req,res)=>{

})
module.exports=router;