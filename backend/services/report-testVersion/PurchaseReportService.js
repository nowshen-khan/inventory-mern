import PurchaseProductsModel from "../../models/Purchases/PurchaseProductsModel.js";
import ReportService from "../Common/ReportService.js";

const PurchaseReportService = (Request) => {
	return ReportService(PurchaseProductsModel, Request, "Total", [
		{
			$lookup: {
				from: "products",
				localField: "ProductID",
				foreignField: "_id",
				as: "products",
			},
		},
		{ $unwind: "$products" },
		{
			$lookup: {
				from: "brands",
				localField: "products.BrandID",
				foreignField: "_id",
				as: "brands",
			},
		},
		{
			$lookup: {
				from: "categories",
				localField: "products.CategoryID",
				foreignField: "_id",
				as: "categories",
			},
		},
	]);
};

export default PurchaseReportService;
