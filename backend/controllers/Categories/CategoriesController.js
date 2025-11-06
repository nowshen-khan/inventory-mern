import DataModel from "../../models/Categories/CategoriesModel.js";
import CreateService from "../../services/common/CreateService.js";
import DropDownService from "../../services/common/DropDownService.js";
import ListService from "../../services/common/ListService.js";
import UpdateService from "../../services/common/UpdateService.js";
import { Types } from "mongoose";
import CheckAssociateService from "../../services/common/CheckAssociateService.js";
import DeleteService from "../../services/common/DeleteService.js";

export const CreateCategories = async (req, res) => {
	const result = await CreateService(req, DataModel);
	res.status(200).json(result);
};

export const UpdateCategories = async (req, res) => {
	const result = await UpdateService(req, DataModel);
	res.status(200).json(result);
};

export const CategoriesList = async (req, res) => {
	const SearchRgx = { $regex: req.params.searchKeyword, $options: "i" };
	const SearchArray = [{ Name: SearchRgx }];
	const result = await ListService(req, DataModel, SearchArray);
	res.status(200).json(result);
};

export const CategoriesDropDown = async (req, res) => {
	const result = await DropDownService(req, DataModel, { _id: 1, Name: 1 });
	res.status(200).json(result);
};

export const DeleteCategories = async (req, res) => {
	const DeleteID = req.params.id;
	const ObjectID = Types.ObjectId;
	const CheckAssociate = await CheckAssociateService(
		{ CategoryID: ObjectID(DeleteID) },
		ProductsModel
	);

	if (CheckAssociate) {
		res
			.status(200)
			.json({ status: "associate", data: "Associate with Product" });
	} else {
		const result = await DeleteService(req, DataModel);
		res.status(200).json(result);
	}
};
