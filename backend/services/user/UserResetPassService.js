import OTPSModel from "../../models/Users/OTPSModel.js";

const UserResetPassService = async (Request, DataModel) => {
	const email = Request.body["email"];
	const OTPCode = Request.body["otp"];
	const NewPass = Request.body["password"];
	const statusUpdate = 1;
	try {
		const OTPUsedCount = await OTPSModel.aggregate([
			{ $match: { email: email, otp: OTPCode, status: statusUpdate } },
			{ $count: "total" },
		]);

		if (OTPUsedCount.length > 0) {
			const passUpdate = await DataModel.updateOne(
				{ email: email },
				{ password: NewPass }
			);
			return { status: "Success", data: passUpdate };
		} else {
			return { status: "Fail", data: "Invalid Request" };
		}
	} catch (error) {
		return { status: "fail", data: error.toString() };
	}
};

export default UserResetPassService;
