const mongoose=require("mongoose");
const initData=require("./data.js");
const  listing=require("../models/schema.js");


 const mongo_url="mongodb://127.0.0.1:27017/wanderlust";

async function main()
    {
        await mongoose.connect(mongo_url);
    }
main().then(()=>
{
    console.log("connected to db");
}
).catch((err)=>
{
    console.log(err);
}
);

const initDb=async ()=>
{
     await listing.deleteMany({});
     await  listing.insertMany(initData.data);
    console.log("data was intialized");
}
initDb();