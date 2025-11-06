import ExpensesModel from "../../models/Expenses/ExpensesModel";

const ExpenseSummaryService = async (Request) => {
	try {
		const UserEmail = Request.headers["email"];
		const data = await ExpensesModel.aggregate([
			{ $match: { UserEmail: UserEmail } },
			{
				$facet: {
					Total: [
						{
							$group: { _id: 0, TotalAmount: { $sum: "$Amount" } },
						},
					],
					Last30Days: [
						{
							$group: {
								_id: {
									$dateToString: { format: "%Y-%m-%d", date: "$createdDate" },
								},
								TotalAmount: { $sum: "$Amount" },
							},
						},
						{ $sort: { _id: -1 } },
						{ $limit: 30 },
					],
				},
			},
		]);
		return { status: "success", data: data };
	} catch (error) {
		return { status: "fail", data: error.toString };
	}
};
export default ExpenseSummaryService;
