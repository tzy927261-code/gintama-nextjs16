const mongoose = require("mongoose")

mongoose.connect(
"mongodb+srv://tzy927261_db_user:<db_password>@cluster0.3lbqvos.mongodb.net/?appName=Cluster0"
)
.then(()=>{
    console.log("连接成功")
})
.catch(err=>{
    console.log(err)
})