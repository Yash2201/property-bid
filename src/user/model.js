import mongoose from "mongoose";
import mongooseDelete from "mongoose-delete";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      index: true
    },
    role: {
      type: String,
      required: true,
      trim: true,
      enum: ['admin', 'user']
    },
    savedLocations: {
      type: String,
      trim: true
    },
    email: {
      type: String,
      unique: true,
      trim: true,
      required: true,
      lowercase: true
    },
    password: {
      type: String,
      required: true,
      trim: true
    }
  },
  {timestamps: true}
);

userSchema.plugin(mongooseDelete, {
  deletedAt: true,        
  deletedBy: true,        
  overrideMethods: true,
});

const User = mongoose.model('User', userSchema);

export default User;