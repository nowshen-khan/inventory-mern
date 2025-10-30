import mongoose from "mongoose";

const DataSchema = new mongoose.Schema(
	{
		UserEmail: {
			type: String,
			required: true,
			unique: true,
			lowercase: true,
			trim: true,
		},
		CustomerName: { type: String, required: true, trim: true },

		Phone: {
			type: String,
			validate: {
				validator: (v) => /^(\+88)?01[3-9]\d{8}$/.test(v),
				message: "Invalid mobile number format",
			},
			unique: true,
		},
		Email: { type: String },
		Address: { type: String },
	},
	{
		timestamps: true,
		versionKey: false,
	}
);

const SuppliersModel = mongoose.model("suppliers", DataSchema);

export default SuppliersModel;
