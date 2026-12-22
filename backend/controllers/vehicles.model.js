import {v2 as cloudinary} from 'cloudinary';

export const createVehicle = async(req, res) => {
    const {name, description, seats, doors, coverImage, gallery} = req.body;
    try {

        if (!name || !description || !seats || !doors || !coverImage || !gallery) {
            return res
            .status(401)
            .json({
                success: false,
                message: 'All feilds are required!'
            });
        }

        const uploadCoverImage = await cloudinary.uploader.upload(coverImage.path, {resource_type: 'cover'});
        const coverImageUrl = uploadCoverImage.secure_url;

        


        
    } catch (error) {
        
    }
}