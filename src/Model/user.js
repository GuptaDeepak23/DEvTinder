import mongoose, { Schema } from "mongoose"

const userSchema = new Schema({
    firstName:{
        type:String
    },
    lastName:{
        type:String
    },
    emailId:{
        type:String
    },
    password:{
        type:String
    },
    age:{
        type:String
    },
    gender:{
        type:String
    }

})

export const Usermodel = mongoose.model("Userji",userSchema)