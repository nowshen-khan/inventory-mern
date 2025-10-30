import OTPSModel from "../../models/Users/OTPSModel.js";
import SendEmailUtility from "../../utility/SendEmailUtility.js";

// 📩 Step 1: Send OTP to email
const UserVerifyEmailService = async (Request, DataModel) => {
	try {
		const email = Request.params.email?.toLowerCase();
		const OTPCode = Math.floor(100000 + Math.random() * 900000);

		// Database First Process
		const UserCount = await DataModel.aggregate([
			{ $match: { email: email } },
			{ $count: "total" },
		]);

		if (UserCount.length > 0) {
			// Database Second Process // Save OTP in DB
			await OTPSModel.create({ email: email, otp: OTPCode });
			// Send OTP via email
			const SendEmail = await SendEmailUtility(
				email,
				"Your PIN Code is = " + OTPCode,
				"Inventory PIN Verification"
			);
			return { status: "Success", data: SendEmail };
		} else {
			return { status: "Fail", data: "No user found" };
		}
	} catch (error) {
		return { status: "fail", data: error.toString() };
	}
};

export default UserVerifyEmailService;
