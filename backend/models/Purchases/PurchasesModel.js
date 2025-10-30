import { Schema, model } from "mongoose";

const DataSchema = Schema(
	{
		UserEmail: String,
		SupplierID: Schema.Types.ObjectId,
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

const PurchasesModel = model("purchases", DataSchema);
export default PurchasesModel;
