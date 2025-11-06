/**
 * Universal Report Generator Service
 * Works for Expense, Purchase, Sales, Return, etc.
 *
 * @param {Model} Model - Mongoose model (e.g. ExpensesModel)
 * @param {Object} Request - Express request object
 * @param {String} sumField - Field name to sum for total (e.g. "Amount" or "Total")
 * @param {Array} lookups - Array of $lookup pipelines (optional)
 */

const ReportService = async (
	Model,
	Request,
	sumField = "Total",
	lookups = []
) => {
	try {
		const UserEmail = Request.headers["email"];
		const FromDate = Request.body["FromDate"];
		const ToDate = Request.body["ToDate"];

		const pipeline = [
			{
				$match: {
					UserEmail: UserEmail,
					createdDate: {
						$gte: new Date(FromDate),
						$lte: new Date(ToDate),
					},
				},
			},
			{
				$facet: {
					Total: [
						{ $group: { _id: 0, TotalAmount: { $sum: `$${sumField}` } } },
					],
					Rows: [...lookups],
				},
			},
		];

		const data = await Model.aggregate(pipeline);
		return { status: "success", data };
	} catch (error) {
		return { status: "fail", data: error.toString() };
	}
};

export default ReportService;
