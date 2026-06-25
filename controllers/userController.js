const User = require("../models/User");

//Creating a new user
exports.createUser = async (req, res) => {
    try {
        const user = new User(req.body);
        await user.save();
        res.status(201).json(user);
    } catch (error) {
        res.status(500).json({ message: "Error creating user", error});
    }
};
//Gett  ing all user
exports.getUser = async (req, res) => {
    try {
        const user = await User.find();
        res.status(200).json(user);
    } catch (error) {
        res.status(500).json({ message: "Error fetching users", error});
    };
};
//Updating a user
exports.updateUser = async (req, res) => {
    try {
        const { id } = req.params;
        const userUpdated = await User.findByIdAndUpdate(id, req.body, {
            new: true,
        });
        if (!userUpdated) {
            return res.status(404).json({ message: "User not found" });
        }
        res.status(200).json(userUpdated);
    } catch (error) {
        res.status(400).json({ message: "Error updating user", error });
    }
};
//Deleting a user
exports.deleteUser = async (req, res) => {
    try {
        const { id } = req.params
        const userDeleted = await User.findByIdAndDelete(id);
        if (!userDeleted) {
            return res.status(404).json({ message: "User not found" });
        }
        res.status(200).json({ message: "User deleted sucessfuly"});
    } catch (error) {
        res.status(500).json({ message: "Error deleting user" });
    }
};