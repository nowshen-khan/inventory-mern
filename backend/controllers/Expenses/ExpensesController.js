import DataModel from "../../models/Expenses/ExpensesModel.js";
import CreateService from "../../services/common/CreateService.js";
import UpdateService from "../../services/common/UpdateService.js";
import ListOneJoinService from "../../services/common/ListOneJoinService.js";
import DeleteService from "../../services/common/DeleteService.js";

export const CreateExpenses = async (req, res) => {
	const result = await CreateService(req, DataModel);
	res.status(200).json(result);
};

export const UpdateExpenses = async (req, res) => {
	const result = await UpdateService(req, DataModel);
	res.status(200).json(result);
};

export const ExpensesList = async (req, res) => {
	const SearchRgx = { $regex: req.params.searchKeyword, $options: "i" };
	const SearchArray = [
		{ Note: SearchRgx },
		{ Amount: SearchRgx },
		{ "Type.Name": SearchRgx },
	];
	const JoinStage = {
		$lookup: {
			from: "expensetypes",
			localfield: "TypeID",
			foreignField: "_id",
			as: "Tpe",
		},
	};
	const result = await ListOneJoinService(
		req,
		DataModel,
		SearchArray,
		JoinStage
	);
	res.status(200).json(result);
};

export const DeleteExpense = async (req, res) => {
	const result = await DeleteService(req, DataModel);
	res.status(200).json(result);
};
