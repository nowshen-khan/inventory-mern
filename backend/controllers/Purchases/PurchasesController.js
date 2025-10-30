import ParentModel from "../../models/Purchases/PurchasesModel.js";
import ChildsModel from "../../models/Purchases/PurchaseProductsModel.js";
import CreateParentChildsService from "../../services/common/CreateParentChildsService";

export const CreatePurchases = async (req, res) => {
	const result = await CreateParentChildsService(
		req,
		ParentModel,
		ChildsModel,
		"PurchaseID"
	);
	res.status(200).json(result);
};
