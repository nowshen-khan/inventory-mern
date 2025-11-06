import ParentModel from "../../models/Sales/SalesModel.js";
import ChildsModel from "../../models/Sales/SalesProductsModel.js";
import CreateParentChildsService from "../../services/common/CreateParentChildsService.js";
import ListOneJoinService from "../../services/common/ListOneJoinService.js";
import DeleteParentChildsService from "../../services/common/DeleteParentChildsService.js";

export const CreateSales = async (req, res) => {
	const result = await CreateParentChildsService(
		req,
		ParentModel,
		ChildsModel,
		"SaleID"
	);
	res.status(200).json(result);
};

export const SalesList = async (req, res) => {
	const SearchRgx = { $regex: req.params.searchKeyword, $options: "i" };
	const JoinStage = {
		$lookup: {
			from: "customers",
			localField: "CustomerID",
			foreignField: "_id",
			as: "customers",
		},
	};
	const SearchArray = [
		{ Note: SearchRgx },
		{ "customers.CustomerName": SearchRgx },
		{ "customers.Address": SearchRgx },
		{ "customers.Phone": SearchRgx },
		{ "customers.Email": SearchRgx },
	];

	const result = await ListOneJoinService(
		req,
		ParentModel,
		SearchArray,
		JoinStage
	);
	res.status(200).json(result);
};

export const SaleDelete = async (req, res) => {
	const result = DeleteParentChildsService(
		req,
		ParentModel,
		ChildsModel,
		"SaleID"
	);
	res.status(200).json(result);
};
