import likesModel from "../../../DB/models/likes.model.js"
import productModel from "../../../DB/models/product.model.js"
import cloudinaryConnection from "../../utils/cloudinary.js"
import generateUniqueString from "../../utils/generateUniqueString.js"




//========================== Add Product ============================//
export const addProduct = async (req, res, next) => {
    const { title, caption } = req.body
    const { _id } = req.authUser


    // image processing
    if (!req.files?.length) return next(new Error('Please upload at least one image', { cause: 400 }))
    let Images = []
    let publicIdsArr = []
 
    const folderId = generateUniqueString(5)
    for (const file of req.files) {
        const { secure_url, public_id } = await cloudinaryConnection().uploader.upload(file.path, {
            folder: `upVoteImages/products/${_id}/${folderId}`
        })
        // console.log(imageData);
        publicIdsArr.push(public_id)
        Images.push({ secure_url, public_id, folderId })
    }

    // create product
    const product = await productModel.create({
        title,
        caption,
        Images,
        addedBy: _id
    })

    if (!product) {
        
        const data = await cloudinaryConnection().api.delete_resources(publicIdsArr)
        // console.log(data);
        return next(new Error('Error while creating product', { cause: 500 }))
    }

    res.status(201).json({
        message: 'Product added successfully',
        data: product
    })
}

//=========================== LikeOrUnlike API ===========================//
export const likesOrUnlikesProduct = async (req, res, next) => {
    const { productId } = req.params
    const { _id } = req.authUser
    const { onModel } = req.body

    // check if product exists
    const product = await productModel.findById(productId)
    if (!product) return next(new Error('Product not found', { cause: 404 }))

    const isAlreadyLiked = await likesModel.findOne({ likedBy: _id, likeDoneOnId: productId })
    if (isAlreadyLiked) {
        // delete liked document
        await likesModel.findByIdAndDelete(isAlreadyLiked._id)
        // unlike
        product.numberOfLikes--;
        await product.save()
        return res.status(200).json({ message: 'Unliked successfully', product })
    }

    // create like document
    const like = await likesModel.create({ likedBy: _id, onModel, likeDoneOnId: productId })
    product.numberOfLikes++;
    await product.save()

    res.status(200).json({ message: 'Liked successfully', data: like, product })
}


export const getAllLikesForProduct = async (req, res, next) => {
    const likes = await likesModel.find({ likeDoneOnId: req.params.productId }).populate([{
        path: 'likeDoneOnId',
    }])
    res.status(200).json({ message: 'success', data: likes })
}