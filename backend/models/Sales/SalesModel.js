import { model, Schema } from "mongoose";

const DataSchema = Schema(
	{
		UserEmail: String,
		CustomerID: Schema.Types.ObjectId,
		VatTax: Number,
		Discount: Number,
		OtherCost: Number,
		GrandTotal: Number,
		Note: String,
	},
	{
		timestamps: true,
		versionKey: false,
	}
);

const SalesModel = model("sales", DataSchema);
export default SalesModel;
