import jwt from "jsonwebtoken";

const CreateToken = async (data) => {
	try {
		const payload = {
			exp: Math.floor(Date.now() / 1000) + 24 * 60 * 60,
			data: data,
		};
		return jwt.sign(payload, process.env.JWT_SECRET);
	} catch (error) {
		console.error("❌ JWT creation failed:", error.message);
		throw new Error("Token generation failed");
	}
};

export default CreateToken;
