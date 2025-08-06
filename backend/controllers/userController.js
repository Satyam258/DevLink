const User = require('../models/User');

const getUserProfile = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select('-password');
    if (!user) return res.status(404).json({ msg: "User not found" });

    res.json(user);
  } catch (err) {
    res.status(500).json({ msg: "Server error", error: err.message });
  }
};

const updateBio = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ msg: "User not found" });

    user.bio = req.body.bio || user.bio;
    await user.save();

    res.json({ msg: "Bio updated", bio: user.bio });
  } catch (err) {
    res.status(500).json({ msg: "Server error", error: err.message });
  }
};


module.exports = { getUserProfile, updateBio };
