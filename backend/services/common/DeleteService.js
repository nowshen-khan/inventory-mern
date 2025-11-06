const DeleteService = async (Request, Model) => {
	try {
		const DeleteID = Request.params.id;
		const UserEmail = Request.headers["email"];

		let QueryObject = {};
		QueryObject["_id"] = DeleteID;
		QueryObject[UserEmail] = UserEmail;

		const Delete = await Model.deleteMany(QueryObject);

		return { status: "success", Delete: Delete };
	} catch (error) {
		return { status: "fail", data: error.toString() };
	}
};

export default DeleteService;
