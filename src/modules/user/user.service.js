import { userModel } from "../../DB/models/index.js";

export const signup = async (req, res, next) => {
    const { name, email, password, role } = req.body;
    const exists = await userModel.findOne({ where: { email } });
    if (exists) {
        return res.status(409).json({ message: "Email already exists" });
    }
    const user = await userModel.create({ name, email, password, role });
    res.status(201).json({ message: "User added successfully", user });
};

export const updateUser = async (req, res, next) => {
    const { id } = req.params;
    const { name, email, role } = req.body;
    
    await userModel.upsert({ id, name, email, role });
    res.status(200).json({ message: "User created or updated successfully" });
};

export const getUserByEmail = async (req, res, next) => {
    const { email } = req.query;
    const user = await userModel.findOne({ where: { email } });
    if (!user) {
        return res.status(404).json({ message: "no user found" });
    }
    res.status(200).json({ user });
};

export const getUserById = async (req, res, next) => {
    const { id } = req.params;
    const user = await userModel.findByPk(id, {
        attributes: { exclude: ['role'] }
    });
    if (!user) {
        return res.status(404).json({ message: "no user found" });
    }
    res.status(200).json(user);
};