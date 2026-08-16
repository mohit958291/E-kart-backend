import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    firstName : {type:String,required:true},
    lastName : {type:String,required:true},
    profilePic : {type:String,default:""},
    profilePicPublicId : {type:String,default:""},
    email : {type:String,require:true,unique:true},
    password:{type:String,require:true},
    role:{
        type:String,
        enum:["user","admin"],
        default:"user",
    },
    token:{type:String,default:null},
    isVerified:{type:Boolean,default:false},
    isLoggedIn:{type:Boolean,default:false},
    otp:{type:String,default:false},
    otpExpiry:{type:Date,default:null},
    address:{type:String},
    city:{type:String},
    zipCode:{type:String},
    phoneNo:{type:String},
    
},{timestamps:true});

export const User =mongoose.model("User",userSchema);
