const UserDetailsService = async (Request, DataModel) => {
	try {
		// Database Process
		const data = await DataModel.aggregate([
			{ $match: { email: Request.headers["email"] } },
			// { $match: { email: Request.user.email } }
		]);

		if (!data || data.length === 0) {
			return { status: "fail", message: "User not found" };
		}
		return { status: "Success", data: data };
	} catch (error) {
		return { status: "fail", data: error.toString() };
	}
};

export default UserDetailsService;
