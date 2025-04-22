import {v2 as cloudinary} from "cloudinary"
import dotenv from "dotenv";
dotenv.config()

cloudinary.config({ 
    cloud_name: 'dkcoahyds', 
    api_key: '884912756545659', 
    api_secret: process.env.API_SECRET // Click 'View API Keys' above to copy your API secret
});

export default cloudinary