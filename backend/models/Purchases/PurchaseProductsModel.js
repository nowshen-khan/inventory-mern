import { Schema, SchemaType, model } from "mongoose";

const DataSchema =
	({
		UserEmail: String,
		PurchaseID: Schema.Types.ObjectId,
		ProductID: Schema.Types.ObjectId,
		Qty: Number,
		UnitCost: Number,
		Total: Number,
	},
	{
		timestamps: true,
		versionKey: false,
	});

const PurchaseProductsModel = model("purchaseproducts", DataSchema);
export default PurchaseProductsModel;
