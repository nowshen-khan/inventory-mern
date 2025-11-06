import DataModel from "../../models/Products/ProductsModel.js";
import CreateService from "../../services/common/CreateService.js";
import UpdateService from "../../services/common/UpdateService.js";
import ListTwoJoinService from "../../services/common/ListTwoJoinService.js";
import { Types } from "mongoose";
import CheckAssociateService from "../../services/common/CheckAssociateService.js";
import DeleteService from "../../services/common/DeleteService.js";
import ReturnProductsModel from "../../models/Returns/ReturnsProductsModel.js";
import SaleProductsModel from "../../models/Sales/SalesProductsModel.js";
import PurchaseProductsModel from "../../models/Purchases/PurchaseProductsModel.js";

export const CreateProducts = async (req, res) => {
	const result = await CreateService(req, DataModel);
	res.status(200).json(result);
};

export const UpdateProducts = async (req, res) => {
	const result = await UpdateService(req, DataModel);
	res.status(200).json(result);
};

export const ProductsList = async (req, res) => {
	const SearchRgx = { $regex: req.params.searchKeyword, $options: "i" };
	const JoinStage1 = {
		$lookup: {
			from: "brands",
			localField: "BrandID",
			foreignField: "_id",
			as: "brands",
		},
	};
	const JoinStage2 = {
		$lookup: {
			from: "categories",
			localField: "CategoryID",
			foreignField: "_id",
			as: "category",
		},
	};
	const searchArray = [
		{ Name: SearchRgx },
		{ Unit: SearchRgx },
		{ Details: SearchRgx },
		{ "brands.Name": SearchRgx },
		{ "categories.Name": SearchRgx },
	];
	const result = await ListTwoJoinService(
		req,
		DataModel,
		searchArray,
		JoinStage1,
		JoinStage2
	);
	res.status(200).json(result);
};

export const DeleteProduct = async (req, res) => {
	const DeleteID = req.params.id;
	const ObjectID = Types.ObjectId;
	const CheckReturnAssociate = await CheckAssociateService(
		{ ProductID: ObjectID(DeleteID) },
		ReturnProductsModel
	);
	const CheckPurchaseAssociate = await CheckAssociateService(
		{ ProductID: ObjectID(DeleteID) },
		PurchaseProductsModel
	);
	const CheckSaleAssociate = await CheckAssociateService(
		{ ProductID: ObjectID(DeleteID) },
		SaleProductsModel
	);

	if (CheckReturnAssociate) {
		res
			.status(200)
			.json({ status: "associate", data: "Associate with Return" });
	} else if (CheckPurchaseAssociate) {
		res
			.status(200)
			.json({ status: "associate", data: "Associate with Purchase" });
	} else if (CheckSaleAssociate) {
		res.status(200).json({ status: "associate", data: "Associate with Sale" });
	} else {
		const result = await DeleteService(req, DataModel);
		res.status(200).json(result);
	}
};
