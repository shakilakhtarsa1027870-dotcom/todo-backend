import mongoose from "mongoose";

const url = 'mongodb+srv://zaid:zaid@cluster0.1ujcs0p.mongodb.net/'

export async function dbConnect(){
    try {
        await mongoose.connect(url)
        console.log("Mongo Db Connect");
        
    } catch (error) {
        console.log("MongoDb not connected", error);
        
    }
}

//server, mongo, model, controller, route, server