import DataModel from "../../models/Expenses/ExpenseTypesModel.js";
import CreateService from "../../services/common/CreateService.js";
import UpdateService from "../../services/common/UpdateService.js";
import ListService from "../../services/common/ListService.js";
import DropDownService from "../../services/common/DropDownService.js";

export const CreateExpenseTypes = async (req, res) => {
	const result = await CreateService(req, DataModel);
	res.status(200).json(result);
};

export const UpdateExpenseTypes = async (req, res) => {
	const result = await UpdateService(req, DataModel);
	res.status(200).json(result);
};

export const ExpenseTypesList = async (req, res) => {
	const SearchRgx = { $regex: req.params.searchKeyword, $options: "i" };
	const SearchArray = [{ Name: SearchRgx }];
	const result = await ListService(req, DataModel, SearchArray);
	res.status(200).json(result);
};

export const ExpenseTypesDropDown = async (req, res) => {
	const result = await DropDownService(req, DataModel, { _id: 1, Name: 1 });
	res.status(200).json(result);
};
