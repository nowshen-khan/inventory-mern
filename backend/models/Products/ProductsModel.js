import { model, Schema } from "mongoose";

const DataSchema = Schema(
	{
		UserEmail: String,
		CategoryID: Schema.Types.ObjectId,
		BrandID: Schema.Types.ObjectId,
		Name: String,
		Unit: String,
		Details: String,
	},
	{
		timestamps: true,
		versionKey: false,
	}
);

const ProductsModel = model("products", DataSchema);

export default ProductsModel;
