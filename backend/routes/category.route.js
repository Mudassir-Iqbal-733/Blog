const categoryRouter = require('express').Router();
const {
    createCategory,
    getAllCategories,
    getCategoryById,
    updateCategory,
    deleteCategory
} = require('../controllers/category.controller');


categoryRouter.post('/', createCategory);
categoryRouter.get("/all", getAllCategories);
categoryRouter.get('/:id', getCategoryById);
categoryRouter.put('/:id', updateCategory);
categoryRouter.delete('/:id', deleteCategory);


module.exports = categoryRouter;