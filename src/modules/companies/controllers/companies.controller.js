import { dbConn } from '../../../../DB/dbConnection.js'
import { CompanyMemberModel } from '../../../../DB/models/company-member.model.js'
import { CompanyModel } from '../../../../DB/models/company.model.js'
import { UserModel } from '../../../../DB/models/users.model.js'
import { handleError } from '../../../middlewares/handleError.js'
import { AppError } from '../../../utils/AppError.js'
import { JobModel } from '../../../../DB/models/job.model.js';


export const createCompany = handleError(
    async(req,res,next)=>{
        const user = req.user
        const data = req.body 


        // Create transaction
        const result = await dbConn.transaction(
         async(transaction)=>{
              
            // Create company
            const company = await CompanyModel.create( { ...data }, {transaction})

            // Add creator as OWNER
            const membership = await CompanyMemberModel.create({
                    companyId:company.id ,
                    userId:user.id,
                    memberRole: 'OWNER'
            } , {transaction})


             return {
                    company,
                    membership
                };



         }
        )


        res.status(201).json({
            status: 'Success',
            message: 'Company created successfully',
            company: result.company,
            membership: { memberRole: result.membership.memberRole }
        });

        
        
    }
)


export const getMyCompany = handleError(
    async(req,res,next)=>{

        // get current User
        let user = req.user

        // get user's company memberships
        const memberships = await CompanyMemberModel.findAll({
            where : {userId:user.id} ,
            include : [
                {
                    model : CompanyModel,
                    as : 'company'
                }
            ]
        })


        res.status(200).json({
            status: 'Success',
            results : memberships.length,
            companies : memberships
        })

    }
)


export const getCompanyById = handleError(
    async(req,res,next)=>{

        const { id } = req.params 
        const company = await CompanyModel.findByPk(id)
        if(!company){
            return next(new AppError('Company not found', 404))
        }

        res.status(200).json({
             status: 'Success',
             company
        })
    }
)


export const updateCompany = handleError(
    async(req,res,next)=>{

        const {id} = req.params
        const data = req.body
        const user = req.user

        // Find company
        let company = await CompanyModel.findByPk(id)
        if(!company){
            return next(new AppError('Company not found', 404))
        }

        // Check users membership
        let membership = await CompanyMemberModel.findOne({
            where : {
                 companyId : id ,
                 userId : user.id
                }
        })

        if(!membership || !['OWNER', 'ADMIN'].includes(membership.memberRole)){
            return next(new AppError('You are not allowed to update this company', 403))
        }

        // Update company
        await company.update({ ...data })

        res.status(200).json({
            status: 'Success',
            message: 'Company updated successfully',
            company
        });
    }
)


export const addCompanyMember = handleError(
    async(req,res,next)=>{

        const { id } = req.params
        const { email, memberRole } = req.body;
        const user = req.user

        // 1. Check company
        let company = await CompanyModel.findByPk(id)
        if(!company){
            return next(new AppError('Company not found', 404))
        }

       // 2. Check requester membership
       let membership = await CompanyMemberModel.findOne({
        where : {
            companyId: id,
            userId: user.id
        }
       })

       if (!membership || !['OWNER', 'ADMIN'].includes(membership.memberRole)) {
          return next(new AppError('You are not allowed to add members', 403));
        }

        // 3. Find the user we want to add
        let newMember = await UserModel.findOne({
            where :  {email} 
        })

        if(!newMember){
            return next(new AppError('User not found', 404))
        }

        // 4. Check if user is already a member
        let existingMember = await CompanyMemberModel.findOne({
            where : {
                 companyId: id,
                userId: newMember.id
            }
        })

         if (existingMember) {
            return next( new AppError('User is already a member', 409))
        }


        // 5. Add new member
        await CompanyMemberModel.create({
            companyId: id,
            userId: newMember.id,
            memberRole
        });


        res.status(201).json({
            status: 'Success',
            message: 'Member added successfully'
        });
    }
)


export const updateCompanyMemberRole = handleError(
    async (req, res, next) => {

        const { id, userId } = req.params;
        const { memberRole } = req.body;
        const user = req.user;

        // Check company
        const company = await CompanyModel.findByPk(id);

        if (!company) {
            return next(new AppError('Company not found', 404));
        }

        // Check requester permission
        const requester = await CompanyMemberModel.findOne({
            where: {
                companyId: id,
                userId: user.id
            }
        });

        if (!requester || !['OWNER', 'ADMIN'].includes(requester.memberRole)) {
            return next(new AppError('You are not allowed to update members', 403));
        }

        // Find target member
        const member = await CompanyMemberModel.findOne({
            where: {
                companyId: id,
                userId
            }
        });

        if (!member) {
            return next(new AppError('Member not found', 404));
        }

        // Prevent changing the owner role
        if (member.memberRole === 'OWNER') {
            return next(new AppError('Cannot change owner role', 403));
        }

        // Update member role
        await member.update({
            memberRole
        });

         res.status(200).json({
            status: 'Success',
            message: 'Member role updated successfully',
            member: {
                userId: member.userId,
                memberRole: member.memberRole
            }
        });
    }
);


export const removeCompanyMember = handleError(
    async (req, res, next) => {

        const { id, userId } = req.params;
        const user = req.user;

        // Check company
        const company = await CompanyModel.findByPk(id);

        if (!company) {
            return next(new AppError('Company not found', 404));
        }

        // Check requester permission
        const requester = await CompanyMemberModel.findOne({
            where: {
                companyId: id,
                userId: user.id
            }
        });

        if (!requester || !['OWNER', 'ADMIN'].includes(requester.memberRole)){
            return next(new AppError('You are not allowed to remove members', 403));
        }

        // Find target member
        const member = await CompanyMemberModel.findOne({
            where: {
                companyId: id,
                userId
            }
        });

        if (!member) {
            return next(new AppError('Member not found', 404));
        }

        // Prevent removing owner
        if (member.memberRole === 'OWNER') {
            return next(new AppError('Cannot remove company owner', 403));
        }

        // Remove member
        await member.destroy();

         res.status(200).json({
            status: 'Success',
            message: 'Member removed successfully'
        });
    }
);


export const deleteCompany = handleError(
    async (req, res, next) => {

        const { id } = req.params;
        const user = req.user;

        // 1- Check company
        const company = await CompanyModel.findByPk(id);

        if (!company) {
            return next(new AppError('Company not found', 404));
        }

        // 2-Check owner
        const membership = await CompanyMemberModel.findOne({
            where: {
                companyId: id,
                userId: user.id
            }
        });

        if (!membership || membership.memberRole !== 'OWNER') {
            return next(new AppError('Only the company owner can delete the company', 403));
        }


        // 3. Check if company has jobs
        const jobsCount = await JobModel.count({
            where: {
                companyId: id
            }
        });

        if (jobsCount > 0) {
          return next(new AppError('Cannot delete company because it has jobs',409));
        }

        // 4. Delete company
        await company.destroy();

        res.status(200).json({
            status: 'Success',
            message: 'Company ownership verified. Ready for deletion.'
        });
    }
);
