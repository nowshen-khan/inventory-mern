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

const CategoriesModel = mongoose.model("categories", DataSchema);

export default CategoriesModel;
