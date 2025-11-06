import ExpensesModel from "../../models/Expenses/ExpensesModel.js";

const ExpenseReportService = async (Request) => {
	try {
		const UserEmail = Request.headers["email"];
		const FromDate = Request.body["FromDate"];
		const ToDate = Request.body["ToDate"];
		const data = await ExpensesModel.aggregate([
			{
				$match: {
					UserEmail: UserEmail,
					createdDate: { $gte: new Date(FromDate), $lte: new Date(ToDate) },
				},
			},
			{
				$facet: {
					Total: [{ $group: { _id: 0, TotalAmount: { $sum: "$Amount" } } }],
					Rows: [
						{
							$lookup: {
								from: "expensetypes",
								localField: "TypeID",
								foreignField: "_id",
								as: "Type",
							},
						},
					],
				},
			},
		]);
		return { status: "success", data: data };
	} catch (error) {
		return { status: "fail", data: error.toString() };
	}
};

export default ExpenseReportService;
