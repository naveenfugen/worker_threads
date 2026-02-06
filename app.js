require('dotenv').config();
const express = require('express');
const sequelize = require("./config/sequelizerDatabase");

const app = express();
app.use(express.json());
const db=require("./config/db")

app.get("/",(req,res)=>{
   return res.status(200).json({success:true,message:"test api is working successfully"})
})
app.use("/api",require("./routes/testRoute"));
app.get("/fibonacci", (req, res) => {
  const n = Number(req.query.n);

  
  if (!Number.isInteger(n) || n < 0) {
    return res.status(400).json({
      error: "Query param must be a non-negative integer",
    });
  }

  console.log(`Worker ${process.pid} computing Fibonacci(${n})`);
  function fibonacci(n){

    if(n<=1) return n;
    return fibonacci(n-1)+fibonacci(n-2);
  }
  const result = fibonacci(n)
  

  res.json({
    input: n,
    result,
    workerPid: process.pid,
  });
});


app.listen(process.env.PORT || 3000,() => {
  console.log(`Server running at http://localhost:${process.env.PORT}`);
});
(async () => {
  try {
    await sequelize.authenticate();
    console.log("Sequelize connected");

    // ✅ Prevent GROUP_CONCAT truncation (safe in all environments)
    await sequelize.query("SET SESSION group_concat_max_len = 1000000");

  } catch (err) {
    console.error("DB connection failed:", err);
  }
})();