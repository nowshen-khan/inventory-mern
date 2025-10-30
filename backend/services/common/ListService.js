const ListService = async (Request, DataModel, SearchArray) => {
	try {
		const pageNo = Number(Request.params.pageNo);
		const perPage = Number(Request.params.perPage);
		const searchValue = Request.params.searchKeyword;
		const UserEmail = Request.headers["email"];
		const skipRow = (pageNo - 1) * perPage;
		let data;
		if (searchValue !== 0) {
			const searchQuery = { $or: SearchArray };
			data = await DataModel.aggregate([
				{ $match: { UserEmail: UserEmail } },
				{
					$match: searchQuery,
				},
				{
					$facet: {
						Total: [{ $count: "count" }],
						Rows: [{ $skip: skipRow }, { $limit: perPage }],
					},
				},
			]);
		} else {
			data = await DataModel.aggregate([
				{ $match: { UserEmail: UserEmail } },
				{
					$facet: {
						Total: [{ $count: "count" }],
						Rows: [{ $skip: skipRow }, { $limit: perPage }],
					},
				},
			]);
		}
		return { status: "Success", data: data };
	} catch (error) {
		return { status: "fail", data: error.toString() };
	}
};

export default ListService;
