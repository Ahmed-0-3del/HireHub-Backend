
import express from "express";
import { allowTo, authenticate } from '../../middlewares/auth.middleware.js';
import { validate } from '../../middlewares/validate.js';
import {
     createCategoryValidation, 
     deleteCategoryValidation, 
     getAllCategoriesValidation, 
     updateCategoryValidation 
} from "./category.validation.js";
import {
     createCategory,
     deleteCategory,
     getAllCategory, 
     getCategoryById, 
     updateCategory 
} from "./category.controller.js";


const categoryRoutes = express.Router();

categoryRoutes.post("/",
    authenticate,
    allowTo("ADMIN"),
    validate(createCategoryValidation),
    createCategory
)

categoryRoutes.get("/",
    validate(getAllCategoriesValidation),
    getAllCategory)

categoryRoutes.get("/:id",getCategoryById)

categoryRoutes.patch('/:id',
    authenticate,
    allowTo('ADMIN'),
    validate(updateCategoryValidation),
    updateCategory
);


categoryRoutes.delete('/:id',
    authenticate,
    allowTo('ADMIN'),
    validate(deleteCategoryValidation),
    deleteCategory
);







export default categoryRoutes ;

