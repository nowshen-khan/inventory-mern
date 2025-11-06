import { Schema } from "mongoose";

const DataSchema = Schema(
	{
		UserEmail: String,
		ReturnID: Schema.Types.ObjectId,
		ProductID: Schema.Types.ObjectId,
		Qty: Number,
		UintCost: Number,
		Total: Number,
	},
	{
		timestamps: true,
		versionKey: false,
	}
);

const ReturnsProductsModel = model("returnproducts", DataSchema);
export default ReturnsProductsModel;
