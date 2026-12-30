
import express  from "express";
import { allowTo, authenticate } from "../../middlewares/auth.middleware.js";
import { validate } from "../../middlewares/validate.js";
import {
     addCompanyMemberValidation,
     createCompanyValidation,
     deleteCompanyValidation,
     getCompanyByIdValidation,
     removeCompanyMemberValidation,
     updateCompanyMemberRoleValidation,
     updateCompanyValidation
 } from "./companies.validation.js";
import {
     addCompanyMember,
     createCompany,
     deleteCompany,
     getCompanyById,
     getMyCompany, 
     removeCompanyMember, 
     updateCompany, 
     updateCompanyMemberRole 
} from "./controllers/companies.controller.js";



const companyRoutes = express.Router();

companyRoutes.post('/create',
    authenticate,
    allowTo('RECRUITER', 'ADMIN'),
    validate(createCompanyValidation),
    createCompany
)


companyRoutes.get("/mycompanies",
    authenticate,
    getMyCompany
)

companyRoutes.get("/:id",
    authenticate,
    validate(getCompanyByIdValidation),
    getCompanyById
)

companyRoutes.patch("/:id",
    authenticate,
    validate(updateCompanyValidation),
    updateCompany
)


companyRoutes.post(
    '/:id/members',
    authenticate,
    validate(addCompanyMemberValidation),
    addCompanyMember
);


companyRoutes.patch(
    '/:id/members/:userId',
    authenticate,
    validate(updateCompanyMemberRoleValidation),
    updateCompanyMemberRole
);



companyRoutes.delete(
    '/:id/members/:userId',
    authenticate,
    validate(removeCompanyMemberValidation),
    removeCompanyMember
);


companyRoutes.delete(
    '/:id',
    authenticate,
    validate(deleteCompanyValidation),
    deleteCompany
);



export default companyRoutes
