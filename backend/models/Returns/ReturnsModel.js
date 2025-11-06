import { model, Schema } from "mongoose";

const DataSchema = Schema(
	{
		UserEmail: String,
		CustomerID: Schema.Types.ObjectId,
		VatTax: Number,
		Discount: Number,
		OtherCost: Number,
		ShippingCost: Number,
		GrandTotal: Number,
		Note: String,
	},
	{
		timestamps: true,
		versionKey: false,
	}
);

const ReturnsModel = model("returns", DataSchema);
export default ReturnsModel;
