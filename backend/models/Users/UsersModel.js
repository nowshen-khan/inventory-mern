import mongoose from "mongoose";

const DataSchema = new mongoose.Schema(
	{
		email: {
			type: String,
			required: true,
			unique: true,
			lowercase: true,
			trim: true,
		},
		firstName: { type: String, required: true, trim: true },
		lastName: { type: String, trim: true },
		mobile: {
			type: String,
			validate: {
				validator: (v) => /^(\+88)?01[3-9]\d{8}$/.test(v),
				message: "Invalid mobile number format",
			},
		},
		password: { type: String, required: true, minlength: 6 },
		photo: { type: String, default: "" },
	},
	{
		timestamps: true,
		versionKey: false,
	}
);

const UsersModel = mongoose.model("Users", DataSchema);

export default UsersModel;
