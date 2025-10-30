import jwt from "jsonwebtoken";

const AuthVerifyMiddleware = (req, res, next) => {
	const Token = req.headers["token"];

	jwt.verify(Token, process.env.JWT_SECRET, function (error, decoded) {
		if (error) {
			console.log(Token);
			res.status(401).json({ status: "Unauthorized" });
		} else {
			const email = decoded["data"];
			console.log(email);
			req.headers.email = email;
			next();
		}
	});
};

export default AuthVerifyMiddleware;
