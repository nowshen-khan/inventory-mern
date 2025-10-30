const UserUpdateService = async (Request, DataModel) => {
	try {
		const data = await DataModel.updateOne(
			{ email: Request.headers["email"] },
			Request.body
		);

		return { status: "Success", data: data };
	} catch (error) {
		return { status: "fail", data: error.toString() };
	}
};

export default UserUpdateService;
