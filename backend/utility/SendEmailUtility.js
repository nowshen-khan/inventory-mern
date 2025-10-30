import nodemailer from "nodemailer";
const SendEmailUtility = async (EmailTo, EmailText, EmailSubject) => {
	try {
		const transporter = nodemailer.createTransport({
			host: "smtp.ethereal.email",
			port: 587,
			secure: false, // true for 465, false for other ports
			auth: {
				user: process.env.EMAIL_USER,
				pass: process.env.EMAIL_PASS,
			},
			tls: { rejectUnauthorized: false },
		});

		const mailOptions = {
			from: `"Inventory App" <${process.env.EMAIL_USER}>`,
			to: EmailTo,
			subject: EmailSubject,
			text: EmailText,
		};

		return await transporter.sendMail(mailOptions);
	} catch (error) {
		console.error("❌ Email sending failed:", error.message);
		throw new Error("Email sending failed");
	}
};

export default SendEmailUtility;
