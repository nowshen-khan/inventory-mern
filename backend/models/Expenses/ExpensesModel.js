import { Schema, model } from "mongoose";

const DataSchema = Schema(
	{
		UserEmail: String,
		TypeID: { type: Schema.Types.ObjectId },
		Amount: Number,
		Note: String,
	},
	{
		timestamps: true,
		versionKey: false,
	}
);

const ExpensesModel = model("expenses", DataSchema);

export default ExpensesModel;
