// Manually handling transaction rollback in database

const CreateParentChildsService = async (
	Request,
	ParentModel,
	ChildsModel,
	JoinPropertyhName
) => {
	try {
		const Parent = Request.body["Parent"];
		Parent.UserEmail = Request.headers["email"];
		const ParentCreation = await ParentModel.create(Parent);
		if (ParentCreation["_id"]) {
			try {
				const Childs = Request.body["Childs"];
				await Childs.forEach((element) => {
					element[JoinPropertyhName] = ParentCreation["_id"];
					element["UserEmail"] = Request.headers["email"];
				});
				const ChildsCreation = await ChildsModel.insertMany(Childs);
				return {
					status: "Success",
					Parent: ParentCreation,
					Childs: ChildsCreation,
				};
			} catch (error) {
				await ParentModel.remove({ _id: ParentCreation["_id"] });
				return { status: "fail", data: "Child Creation Failed" };
			}
		}
	} catch (error) {
		return { status: "fail", data: error.toString() };
	}
};

export default CreateParentChildsService;
