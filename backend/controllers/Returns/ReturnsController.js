import ParentModel from "../../models/Returns/ReturnsModel.js";
import ChildsModel from "../../models/Returns/ReturnsProductsModel.js";
import CreateParentChildsService from "../../services/common/CreateParentChildsService.js";
import ListOneJoinService from "../../services/common/ListOneJoinService.js";
import DeleteParentChildsService from "../../services/common/DeleteParentChildsService.js";

export const CreateReturn = async (req, res) => {
	const result = await CreateParentChildsService(
		req,
		ParentModel,
		ChildsModel,
		"ReturnID"
	);
	res.status(200).json(result);
};

// should be check
export const ReturnsList = async (req, res) => {
	const SearchRgx = { $regex: req.params.searchKeyword, $options: "i" };
	const JoinStage = {
		$lookup: {
			from: "suppliers",
			localField: "SupplierID",
			foreignField: "_id",
			as: "supliers",
		},
	};
	const SearchArray = [
		{ VatTax: SearchRgx },
		{ Discount: SearchRgx },
		{ OtherCost: SearchRgx },
		{ Note: SearchRgx },
		{ "suppliers.Name": SearchRgx },
		{ "supliers.Address": SearchRgx },
		{ "suppliers.Phone": SearchRgx },
		{ "suppliers.Email": SearchRgx },
		{ GrandTotal: SearchRgx },
		{ ShippingCost: SearchRgx },
	];

	const result = await ListOneJoinService(
		req,
		ParentModel,
		SearchArray,
		JoinStage
	);
	res.status(200).json(result);
};

export const ReturnDelete = async (req, res) => {
	const result = DeleteParentChildsService(
		req,
		ParentModel,
		ChildsModel,
		"ReturnID"
	);
	res.status(200).json(result);
};
