import { Schema, model } from "mongoose";


const productSchema = new Schema({
    title: { type: String, required: true },
    caption: { type: String, default: "no caption" },
    Images: [{
        secure_url: { type: String, required: true },
        public_id: { type: String, required: true, unique: true },
        folderId: { type: String, required: true, unique: true },
    }],
    addedBy: { type: Schema.Types.ObjectId, ref: 'User' },
    numberOfLikes: { type: Number, default: 0, min: 0 },
}, {
    timestamps: true
})

export default model('Product', productSchema)

// [1, 2, 3]
// ['amiura', 39, true]

// [{
//     secure_url: "https://res.cloudinary.com/dzqhcj6eu/image/upload/v1619678117/amiura/2021-04-29T07:55:16.840Z.png",
//     public_id: "amiura/2021-04-29T07:55:16.840Z"
// }, {
//     secure_url: "https://res.cloudinary.com/dzqhcj6eu/image/upload/v1619678117/amiura/2021-04-29T07:55:16.840Z.png",
//     public_id: "amiura/2021-04-29T07:55:16.840Z"
// },
//     {
//         secure_url: "https://res.cloudinary.com/dzqhcj6eu/image/upload/v1619678117/amiura/2021-04-29T07:55:16.840Z.png",
//         public_id: "amiura/2021-04-29T07:55:16.840Z"
//     }
// ]