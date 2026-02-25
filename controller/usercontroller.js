const usermodel = require('../model/usermodel');
const bcrypt = require('bcrypt');
const userRegister = async (req, res) => {
	try {
		const { fullname, email, password, confirmpassword } = req.body;

		// 1️⃣ Validation
		if (!fullname || !email || !password || !confirmpassword) {
			return res.status(400).send("All fields are required");
		}

		if (password !== confirmpassword) {
			return res.status(400).send("Passwords do not match");
		}

		// 2️⃣ Check existing user
		const existingUser = await usermodel.findOne({ email });
		if (existingUser) {
			return res.status(400).send("User already exists");
		}

		// 3️⃣ Hash password
		const hashedPassword = await bcrypt.hash(password, 10);

		// 4️⃣ Save user
		const newUser = new usermodel({
			fullname,
			email,
			password: hashedPassword
		});

		await newUser.save();

		// 5️⃣ Redirect after success
		res.redirect('/login');

	} catch (err) {
		console.log("registration error:", err);
		res.status(500).send("Server error");
	}
};



module.exports =
{
	userRegister
}