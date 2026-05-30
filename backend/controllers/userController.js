import User from "../models/User.js";

// Get Profile
export const getProfile = async (
  req,
  res
) => {
  res.status(200).json(req.user);
};

// Update Profile
export const updateProfile = async (
  req,
  res
) => {
  try {
    const user =
      await User.findById(
        req.user._id
      );

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    user.name =
      req.body.name || user.name;

    user.phone =
      req.body.phone || user.phone;

    user.college =
      req.body.college ||
      user.college;

    user.department =
      req.body.department ||
      user.department;

    user.course =
      req.body.course ||
      user.course;

    user.semester =
      req.body.semester ||
      user.semester;

    user.year =
      req.body.year || user.year;

    const updatedUser =
      await user.save();

    res.status(200).json(
      updatedUser
    );
  } catch (error) {
    res.status(500).json({
      message:
        "Failed to update profile",
    });
  }
};