const { default: bcrypt } = require("bcryptjs");
const UserModel = require("../models/UserModel");
const RegisterNewUser = async (req, res) => {
  const { password, Lastname, Firstname, Phonenumber } = req.body;
  try {
    //// to check if task exist in our db under task collection
    if (!Phonenumber || !Lastname || !Firstname) {
      return res.status(511).json({
        message: "Firstname, Lastname or Phonenumber are required",
      });
    }

    const userExist = await UserModel.findOne({
      Firstname,
    });
    if (userExist) {
      return res.status(405).json({
        message: "Firstname already in use",
      });
    }

    ///// to create a new user
    const createNewUser = new UserModel({
      password,
      Lastname,
      Firstname,
      Phonenumber,
      Email,
    });

    /// we are saving the everything thing is the req.body to the db
    const taskResult = await createNewUser.save();

    /////where am returning the data if successful
    // res.status(200).json(taskResult);
    // or this
    //where am returning the data if successful
    res.status(200).json({
      _id: taskResult._id,
      Email: taskResult.email,
      Firstname: taskResult.Firstname,
      Lastname: taskResult.Lastname,
      Phonenumber: taskResult.Phonenumber,
      password: taskResult.password,
    });
  } catch (error) {
    ///where am hangling my server error message
    res.status(404).json({
      message: "internal server error",
    });
  }
};

const Login = async (req, res) => {
  const { email, password } = req.body;
  try {
    //// to check if task exist in our db under task collection

    const checkUser = await UserModels.findOne({
      email,
    });
    if (!checkUser) {
      return res.status(405).json({
        message: "Invalid User",
      });
    }
    const validPassword = await bcrypt.compare(password, checkUser.password);
    if (!validPassword) {
      return res.json({
        message: "Invalid password",
      });
    }

    /// we are saving the everything thing is the req.body to the db
    const taskResult = checkUser;

    /////where am returning the data if successful
    // res.status(200).json(taskResult);
    // or this
    //where am returning the data if successful
    res.status(200).json({
      _id: taskResult._id,
      Email: taskResult.email,
      Firstname: taskResult.Firstname,
      Lastname: taskResult.Lastname,
      Phonenumber: taskResult.Phonenumber,
      password: taskResult.password,
    });
  } catch (error) {
    ///where am hangling my server error message
    res.status(404).json({
      message: "Failed to send data",
    });
  }
};

const GetAllUser = async (req, res) => {
  try {
    const result = await TaskModel.find().sort({ createdAt: -1 });
    res.status(200).json(result);
  } catch (error) {
    res.status(404).json({
      message: "Failed to fetch data",
    });
  }
};

module.exports = {
  RegisterNewUser,
  Login,
  GetAllUser,
};
