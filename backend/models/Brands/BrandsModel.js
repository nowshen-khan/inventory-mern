import mongoose from "mongoose";
const DataSchema = mongoose.Schema(
	{
		UserEmail: String,
		Name: { type: String, unique: true },
	},
	{
		timestamps: true,
		versionKey: false,
	}
);

const BrandsModel = mongoose.model("brands", DataSchema);

export default BrandsModel;
