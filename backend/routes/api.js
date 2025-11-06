import express from "express";
import AuthVerifyMiddleware from "../middlewares/AuthVerifyMiddleware.js";
import {
	Registration,
	Login,
	RecoverResetPass,
	RecoverVerifyOTP,
	RecoverVerifyEmail,
	ProfileDetails,
	ProfileUpdate,
} from "../controllers/Users/UsersController.js";
import {
	BrandDropDown,
	BrandList,
	CreateBrand,
	UpdateBrand,
} from "../controllers/Brands/BrandsController.js";

import {
	CategoriesDropDown,
	CategoriesList,
	CreateCategories,
	UpdateCategories,
} from "../controllers/Categories/CategoriesController.js";

import {
	CreateCustomers,
	CustomersDropDown,
	CustomersList,
	UpdateCustomers,
} from "../controllers/Customers/CustomersController.js";

import {
	CreateSuppliers,
	SuppliersDropDown,
	SuppliersList,
	UpdateSuppliers,
} from "../controllers/Suppliers/SuppliersController.js";
import {
	CreateExpenseTypes,
	ExpenseTypesDropDown,
	ExpenseTypesList,
	UpdateExpenseTypes,
} from "../controllers/Expenses/ExpenseTypesController.js";
import {
	CreateProducts,
	ProductsList,
	UpdateProducts,
} from "../controllers/Products/ProductsController.js";
import {
	CreateExpenses,
	ExpensesList,
	UpdateExpenses,
} from "../controllers/Expenses/ExpensesController.js";
import {
	CreatePurchases,
	PurchasesDelete,
	PurchasesList,
} from "../controllers/Purchases/PurchasesController.js";
import {
	CreateReturn,
	ReturnDelete,
	ReturnsList,
} from "../controllers/Returns/ReturnsController.js";
import {
	CreateSales,
	SaleDelete,
	SalesList,
} from "../controllers/Sales/SalesController.js";

const router = express.Router();

// User Profile
router.post("/Registration", Registration);
router.post("/Login", Login);
router.post("/ProfileUpdate", AuthVerifyMiddleware, ProfileUpdate);
router.get("/ProfileDetails", AuthVerifyMiddleware, ProfileDetails);
router.get("/RecoverVerifyEmail/:email", RecoverVerifyEmail);
router.get("/RecoverVerifyOTP/:email/:otp", RecoverVerifyOTP);
router.post("/RecoverResetPass", RecoverResetPass);

// Brands
router.post("/CreateBrand", AuthVerifyMiddleware, CreateBrand);
router.post("/UpdateBrand/:id", AuthVerifyMiddleware, UpdateBrand);
router.get(
	"/BrandList/:pageNo/:perpage/:searchKeyword",
	AuthVerifyMiddleware,
	BrandList
);
router.get("/BrandDropDown", AuthVerifyMiddleware, BrandDropDown);

// Categories
router.post("/CreateCategories", AuthVerifyMiddleware, CreateCategories);
router.post("/UpdateCategories/:id", AuthVerifyMiddleware, UpdateCategories);
router.get(
	"/CategoriesList/:pageNo/:perpage/:searchKeyword",
	AuthVerifyMiddleware,
	CategoriesList
);
router.get("/CategoriesDropDown", AuthVerifyMiddleware, CategoriesDropDown);

// Customers
router.post("/CreateCustomers", AuthVerifyMiddleware, CreateCustomers);
router.post("/UpdateCustomers/:id", AuthVerifyMiddleware, UpdateCustomers);
router.get(
	"/CustomersList/:pageNo/:perpage/:searchKeyword",
	AuthVerifyMiddleware,
	CustomersList
);
router.get("/CustomersDropDown", AuthVerifyMiddleware, CustomersDropDown);

// Suppliers
router.post("/CreateSupplier", AuthVerifyMiddleware, CreateSuppliers);
router.post("/UpdateSupplier/:id", AuthVerifyMiddleware, UpdateSuppliers);
router.get(
	"/SuppliersList/:pageNo/:perpage/:searchKeyword",
	AuthVerifyMiddleware,
	SuppliersList
);
router.get("/SuppliersDropDown", AuthVerifyMiddleware, SuppliersDropDown);

// Expense Types
router.post("/CreateExpenseTypes", AuthVerifyMiddleware, CreateExpenseTypes);
router.post(
	"/UpdateExpenseTypes/:id",
	AuthVerifyMiddleware,
	UpdateExpenseTypes
);
router.get(
	"/ExpenseTypesList/:pageNo/:perpage/:searchKeyword",
	AuthVerifyMiddleware,
	ExpenseTypesList
);
router.get("/ExpenseTypesDropDown", AuthVerifyMiddleware, ExpenseTypesDropDown);

// Expense
router.post("/CreateExpense", AuthVerifyMiddleware, CreateExpenses);
router.post("/UpdateExpense/:id", AuthVerifyMiddleware, UpdateExpenses);
router.get(
	"/ExpensesList/:pageNo/:perpage/:searchKeyword",
	AuthVerifyMiddleware,
	ExpensesList
);

// Products
router.post("/CreateProducts", AuthVerifyMiddleware, CreateProducts);
router.post("/UpdateProducts/:id", AuthVerifyMiddleware, UpdateProducts);
router.get(
	"/ProductsList/:pageNo/:perpage/:searchKeyword",
	AuthVerifyMiddleware,
	ProductsList
);

// Purchases
router.post("/CreatePurchase", AuthVerifyMiddleware, CreatePurchases);
router.get(
	"/PurchasesList/:pageNo/:perpage/:searchKeyword",
	AuthVerifyMiddleware,
	PurchasesList
);
router.get("/PurchaseDelete/:id", AuthVerifyMiddleware, PurchasesDelete);

// Sales
router.post("/CreateSales", AuthVerifyMiddleware, CreateSales);
router.get(
	"/SalesList/:pageNo/:perpage/:searchKeyword",
	AuthVerifyMiddleware,
	SalesList
);
router.get("/SaleDelete/:id", AuthVerifyMiddleware, SaleDelete);

// Return
router.post("/CreateReturn", AuthVerifyMiddleware, CreateReturn);
router.get(
	"/ReturnsList/:pageNo/:perpage/:searchKeyword",
	AuthVerifyMiddleware,
	ReturnsList
);
router.get("/ReturnDelete/:id", AuthVerifyMiddleware, ReturnDelete);

export default router;
