import { Schema, model } from "mongoose";

const appSchema=new Schema({
    jobId:{
        type: Schema.Types.ObjectId, ref:"Jop"
    },
    jobId:{
        type: Schema.Types.ObjectId, ref:"Jop"
    },
},{
    timestamps: true
})