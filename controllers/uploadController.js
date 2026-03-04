const cloudinary = require("../config/cloudinary");

const uploadImage = async (req, res) => {
  try {
    const file = req.files.image;

    const result = await cloudinary.uploader.upload(file.tempFilePath, {
      folder: "shopsphere",
    });

    res.json({
      imageUrl: result.secure_url,
    });
  } catch (error) {
    res.status(500).json({ message: "Image upload failed" });
  }
};

module.exports = { uploadImage };