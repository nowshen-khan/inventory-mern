const UserCreateService = async (Request, DataModel) => {
	try {
		const PostBody = Request.body;
		if (!PostBody || Object.keys(PostBody).length === 0) {
			return { success: false, message: "Request body is empty" };
		}
		const data = await DataModel.create(PostBody);

		return { status: "Success", data: data };
	} catch (error) {
		if (error.code === 11000) {
			return { status: "fail", message: "Email already exists" };
		}
		return { status: "fail", data: error.toString() };
	}
};

export default UserCreateService;
