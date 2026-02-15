export const getMessages = async (req, res, next) => {
  try {
    const userId = req.user._id;

    const messages = await messageModel.find({ receiverId: userId });
    return res.status(200).json({
      success: true,
      messages,
    });
  } catch (error) {
    return next(new Error(error.message));
  }
};
