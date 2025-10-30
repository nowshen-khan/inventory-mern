import { Schema, model } from "mongoose";

const DataSchema = Schema(
	{
		UserEmail: String,
		Name: { type: String, unique: true },
	},
	{
		timestamps: true,
		versionKey: false,
	}
);

const ExpenseTypesModel = model("expensetypes", DataSchema);

export default ExpenseTypesModel;
