
import multer from "multer";
import { AppError } from "../utils/AppError.js";
import { handleError } from "./handleError.js";


// 1. Store file in memory
const storage = multer.memoryStorage();

// 2. Allow PDF files only
const fileFilter = (req,file,cb)=>{
    if(file.mimetype !== 'application/pdf' ){
        return cb(new AppError('Only PDF files are allowed', 400))
    }

    cb(null,true)
}

// 3. Configure Multer
const upload = multer({
    storage,
    fileFilter,
    limits : { fileSize : 5 * 1024 * 1024 }
})

// 4. Handle upload errors
export const uploadResume = handleError(
    async(req,res,next)=>{

        upload.single('resume')(req,res,(err)=>{

            if(err instanceof multer.MulterError){
                if(err.code === 'LIMIT_FILE_SIZE'){
                    return next(new AppError('Resume must be 5MB or less', 400))
                }
              return next(new AppError('File upload failed', 400)); 
            }

            if(err) {
                return next(err);
            }

            next();
        })
    }
)