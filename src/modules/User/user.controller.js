import User from "../../../DB/models/user.model.js"
// import bcrypt from 'bcryptjs'
// import jwt from 'jsonwebtoken'
// // import cloudinary from "../../utils/cloudinary.js"
import cloudinaryConnection from "../../utils/cloudinary.js"


// export const SignUpHandeler = async (req, res, next) => {
//     const { username, email, password, age, gender } = req.body
//     // email check
//     const isEmailExists = await User.findOne({ email })
//     if (isEmailExists) return next(new Error('Email is already exists', { cause: 409 }))

//     // hash password
//     const hashPass = bcrypt.hashSync(password, +process.env.SALT_ROUNDS)

//     const newUser = await User.create({ username, email, password: hashPass, age, gender })
//     return res.status(201).json({ message: 'User created successfully', newUser })
// }



// export const SignInHandeler = async (req, res, next) => {
//     const { email, password } = req.body

//     // email check
//     const isEmailExists = await User.findOne({ email })
//     if (!isEmailExists) return next(new Error('invalid login credentials', { cause: 404 }))

//     // hash password
//     const isPasswordMatched = bcrypt.compareSync(password, isEmailExists.password)
//     if (!isPasswordMatched) return next(new Error('invalid login credentials', { cause: 404 }))

    
//     const token = jwt.sign(
//         { id: isEmailExists._id, userEmail: isEmailExists.email },
//         process.env.LOGIN_SIGNATURE,
//         {
//             expiresIn: '1h',
//             // algorithm:'ES512'
//         }
//     )
//     return res.status(200).json({ message: 'User LoggedIn successfully', token })
// }


// export const updateAccount = async (req, res, next) => {
//     const { username, email, age } = req.body
//     const { _id } = req.authUser

//     if (email) {
//         // email check
//         const isEmailExists = await User.findOne({ email })
//         if (isEmailExists) return next(new Error('Email is already exists', { cause: 409 }))
//     }
//     const updatedUser = await User.findByIdAndUpdate(_id, {
//         username, email, age
//     }, {
//         new: true
//     })
//     if (!updatedUser) return next(new Error('update fail'))
//     res.status(200).json({ message: 'done', updatedUser })
// }


// //================================= Delete Account API =====================//

// export const deleteAccount = async (req, res, next) => {
//     const { _id } = req.authUser
//     const deletedUser = await User.findByIdAndDelete(_id)
//     if (!deletedUser) return next(new Error('delete fail'))
//     res.status(200).json({ message: 'done' })
// }

// //================================= Get User Profile API =====================//

// export const getUserProfile = async (req, res, next) => {
//     res.status(200).json({ message: "User data:", data: req.authUser })
// }




export const fileUpload = async (req, res, next) => {
    console.log(req.file);
    // upload on cloudinary
    const data = await cloudinaryConnection().uploader.upload(req.file.path, {
        folder: 'general/users',
        resource_type: 'auto',
        

    })
    res.status(200).json({ message: "User data:", data })
}
export const deletAssets = async (req, res, next) => {
    const {publicId}=req.body
    // delete on cloudinary
    // const data = await cloudinaryConnection().uploader.destroy(publicId, {resource_type: 'image', invalidate: true, type: 'upload'})
    // const data = await cloudinaryConnection().uploader.destroy('general/users')
    const data = await cloudinaryConnection().api.delete_resources_by_prefix(publicId)
    // if(data.deleted_counts){
    //     res.status(400).json({ message: " deleted faild" })
    // }
    res.status(200).json({ message: "successed deleted:", data })
}



