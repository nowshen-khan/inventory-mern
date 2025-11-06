// Using Mongoose session for handling transaction rollback in database

import { startSession } from "mongoose";

const CreateParentChildsService = async (
	Request,
	ParentModel,
	ChildsModel,
	JoinPropertyhName
) => {
	// Create Tansaction session
	const session = await startSession();
	try {
		// Begin Transaction
		await session.startTransaction();

		// First Database process
		const Parent = Request.body["Parent"];
		Parent.UserEmail = Request.headers["email"];
		const ParentCreation = await ParentModel.create([Parent], { session });

		// Second Database process

		const Childs = Request.body["Childs"];
		await Childs.forEach((element) => {
			element[JoinPropertyhName] = ParentCreation[0]["_id"];
			element["UserEmail"] = Request.headers["email"];
		});
		const ChildsCreation = await ChildsModel.insertMany(Childs, { session });

		// Transaction success
		await session.commitTransaction();
		session.endSession();
		return {
			status: "Success",
			Parent: ParentCreation,
			Childs: ChildsCreation,
		};
	} catch (error) {
		// Rollback Transaction if fail
		await session.abortTransaction();
		session.endSession();
		return { status: "fail", data: error.toString() };
	}
};

export default CreateParentChildsService;
