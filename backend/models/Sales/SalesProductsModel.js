import { Schema } from "mongoose";

const DataSchema = Schema(
	{
		UserEmail: String,
		SaleID: Schema.Types.ObjectId,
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

const SalesProductsModel = model("saleproducts", DataSchema);
export default SalesProductsModel;
