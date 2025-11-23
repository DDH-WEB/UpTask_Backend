import mongoose, {Schema, Document, type BooleanExpression} from 'mongoose'

export interface IUser extends Document  {
    email: string,
    password: string,
    name: string,
    confirmed: boolean,
    welcome:boolean
}

const userSchema : Schema = new Schema ({
    email: {
        type: String,
        require: true,
        lowercase: true,
        unique: true
    },
    password:{
        type: String,
        require: true
    },
    name:{
        type: String,
        require: true
    },
    confirmed:{
        type: Boolean,
        default: false
    },
    welcome:{
        type: Boolean,
        default: true
    },
})

const User = mongoose.model<IUser>('User', userSchema)
export default User