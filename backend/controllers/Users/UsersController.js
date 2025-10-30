import DataModel from "../../models/Users/UsersModel.js";
import OTPSModel from "../../models/Users/OTPSModel.js";
import UserCreateService from "../../services/user/UserCreateService.js";
import UserLoginService from "../../services/user/UserLoginService.js";
import UserUpdateService from "../../services/user/UserUpdateService.js";
import UserDetailsService from "../../services/user/UserDetailsService.js";
import UserResetPassService from "../../services/user/UserResetPassService.js";
import UserVerifyOTPService from "../../services/user/UserVerifyOTPService.js";
import UserVerifyEmailService from "../../services/user/UserVerifyEmailService.js";

export const Registration = async (req, res) => {
	const result = await UserCreateService(req, DataModel);
	res.status(200).json(result);
};
export const Login = async (req, res) => {
	const result = await UserLoginService(req, DataModel);
	res.status(200).json(result);
};
export const ProfileUpdate = async (req, res) => {
	const result = await UserUpdateService(req, DataModel);
	res.status(200).json(result);
};
export const ProfileDetails = async (req, res) => {
	const result = await UserDetailsService(req, DataModel);
	res.status(200).json(result);
};
export const RecoverVerifyEmail = async (req, res) => {
	const result = await UserVerifyEmailService(req, DataModel);
	res.status(200).json(result);
};
export const RecoverVerifyOTP = async (req, res) => {
	const result = await UserVerifyOTPService(req, OTPSModel);
	res.status(200).json(result);
};
export const RecoverResetPass = async (req, res) => {
	const result = await UserResetPassService(req, DataModel);
	res.status(200).json(result);
};
