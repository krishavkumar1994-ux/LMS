import { User } from "../models/user.model.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const generateAcessAndRefreshToken = async function(userId) {
    try{
        const user = await User.findById(userId);
        if (!user) {
            throw new ApiError(404, "User not found");
        }

        const accessToken = user.generateAccessToken();
        const refreshToken = user.generateRefreshToken();

        user.refreshToken = refreshToken;
        await user.save({ validateBeforeSave: false });

        return { accessToken, refreshToken };
        
    } catch (error) {
        throw new ApiError(500, "Failed to generate access and refresh token");
    }
}

const registerUser = asyncHandler(async (req, res) => {

        const { email, username, password, fullName } = req.body;

        const user = await User.findOne({
            $or: [{ email }, { username }]
        })
        if (user) {
            throw new ApiError(409, "Username or email already exists");
        }

        const newUser = await User.create({
            email,
            username,
            password,
            fullName
        });

        const createdUser = await User.findById(newUser._id)
            .select("-password -refreshToken");

        if (!createdUser) {
            throw new ApiError(500, "Failed to create user");
        }

        return res.status(201).json(
            new ApiResponse(201, "User registered successfully", createdUser)
        );
    }
);

export { registerUser };
