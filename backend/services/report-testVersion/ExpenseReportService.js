import ExpensesModel from "../../models/Expenses/ExpensesModel.js";
import ReportService from "../Common/ReportService.js";

const ExpenseReportService = (Request) => {
	return ReportService(ExpensesModel, Request, "Amount", [
		{
			$lookup: {
				from: "expensetypes",
				localField: "TypeID",
				foreignField: "_id",
				as: "Type",
			},
		},
	]);
};

export default ExpenseReportService;
