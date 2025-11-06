import ParentModel from "../../models/Purchases/PurchasesModel.js";
import ChildsModel from "../../models/Purchases/PurchaseProductsModel.js";
import CreateParentChildsService from "../../services/common/CreateParentChildsService.js";
import ListOneJoinService from "../../services/common/ListOneJoinService.js";
import DeleteParentChildsService from "../../services/common/DeleteParentChildsService.js";

export const CreatePurchases = async (req, res) => {
	const result = await CreateParentChildsService(
		req,
		ParentModel,
		ChildsModel,
		"PurchaseID"
	);
	res.status(200).json(result);
};

export const PurchasesList = async (req, res) => {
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

export const PurchasesDelete = async (req, res) => {
	const result = DeleteParentChildsService(
		req,
		ParentModel,
		ChildsModel,
		"PurchaseID"
	);
	res.status(200).json(result);
};
