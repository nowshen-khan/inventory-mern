import mongoose from "mongoose";
const OTPSchema = new mongoose.Schema(
	{
		email: { type: String, required: true, lowercase: true, trim: true },
		otp: { type: Number, required: true },
		status: { type: Number, default: 0 },
	},
	{
		timestamps: true,
		versionKey: false,
	}
);

const OTPSModel = mongoose.model("otps", OTPSchema);
export default OTPSModel;
