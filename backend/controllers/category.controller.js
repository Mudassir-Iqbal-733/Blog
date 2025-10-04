const Category = require('../models/category.model');

const createCategory = async (req, res) =>{
    const { name , isActive } = req.body;
    try {
        const category = new Category({ name, isActive });
        await category.save();
        res.status(201).json(category);
    }
    catch (error) {
        res.status(400).json({ message: error.message });
    }
}


const getAllCategories = async (req, res) => {
    try {
        const categories = await Category.find();
        res.status(200).json(categories);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getCategoryById = async (req, res) => {
    const { id } = req.params;
    try {
        const category = await Category.findById(id);
        if (!category) {
            return res.status(404).json({ message: "Category not found" });
        }
        res.status(200).json(category);
    } catch (error) {
        
        res.status(500).json({ message: error.message });
    }
};

const updateCategory = async (req, res) => {
    const { id } = req.params;
    const { name, isActive } = req.body;
    try {
        const category = await Category.findByIdAndUpdate(
            id,
            { name, isActive },
            { new: true, runValidators: true }
        );
        if (!category) {
            return res.status(404).json({ message: "Category not found" });
        }
        res.status(200).json(category);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

const deleteCategory = async (req, res) => {
    const { id } = req.params;
    try {
        const category = await Category.findByIdAndDelete(id);
        if (!category) {
            return res.status(404).json({ message: "Category not found" });
        }
        res.status(200).json({ message: "Category deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    createCategory,
    getAllCategories,
    getCategoryById,
    updateCategory,
    deleteCategory
};