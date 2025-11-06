import { startSession } from "mongoose";
const DeleteParentChildsService = async (
	Request,
	ParentModel,
	ChildsModel,
	JoinPropertyName
) => {
	const session = await startSession();
	try {
		await session.startTransaction();
		const DeleteID = Request.params.id;
		const UserEmail = Request.headers["email"];
		let ChildQueryObject = {};
		ChildQueryObject[JoinPropertyName] = DeleteID;
		ChildQueryObject[UserEmail] = UserEmail;

		let ParentQueryObject = {};
		ParentQueryObject["_id"] = DeleteID;
		ParentQueryObject[UserEmail] = UserEmail;

		const ChildsDelete = await ChildsModel.remove(ChildQueryObject).session(
			session
		);

		const ParentDelete = await ParentModel.remove(ParentQueryObject).session(
			session
		);

		await session.commitTransaction();
		session.endSession();
		return { status: "success", Parent: ParentDelete, Childs: ChildsDelete };
	} catch (error) {
		await session.abortTransaction();
		session.endSession();
		return { status: "fail", data: error.toString() };
	}
};

export default DeleteParentChildsService;
