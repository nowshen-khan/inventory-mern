// 🔢 Step 2: Verify OTP
const UserVerifyOTPService = async (Request, DataModel) => {
	try {
		const email = Request.params.email;
		const OTPCode = Request.params.otp;
		const status = 0;
		const statusUpdate = 1;

		// Database First Process
		const OTPCount = await DataModel.aggregate([
			{ $match: { email, otp: OTPCode, status: status } },
			{ $count: "total" },
		]);

		if (OTPCount.length > 0) {
			// Database Second Process
			const OPTUpdate = await DataModel.updateOne(
				{ email: email, otp: OTPCode, status: status },
				{ email: email, otp: OTPCode, status: statusUpdate }
			);

			return { status: "Success", data: OPTUpdate };
		} else {
			return { status: "Fail", data: "Invalid OTP Code" };
		}
	} catch (error) {
		return { status: "fail", data: error.toString() };
	}
};

export default UserVerifyOTPService;
