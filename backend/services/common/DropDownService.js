const DropDownService = async (Request, DataModel, Projection) => {
	try {
		const UserEmail = Request.headers["email"];
		const data = await DataModel.aggregate([
			{ $match: { UserEmail: UserEmail } },
			{ $project: Projection },
		]);
		return { status: "Success", data: data };
	} catch (error) {
		return { status: "fail", data: error.toString() };
	}
};

export default DropDownService;
