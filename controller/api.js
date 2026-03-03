const USER = require("../model/api");

exports.apipage = async (req, res) => {
  try {
    const alldata = await USER.find();
    res.status(200).json({
      status: "sucees",
      message: "data get sucess",
      data: alldata,
    });
  } catch (error) {
    res.status(404).json({
      stauts: "fail",
      message: error.message,
    });
  }
};
exports.createData = async (req, res) => {
  try {
    const data = req.body;
    const userData = await USER.create(data);
    res.status(201).json({
      stauts: "sucess",
      message: "data enter sucess",
      data: userData,
    });
  } catch (error) {
    res.status(404).json({
      stauts: "fail",
      message: error.message,
    });
  }
};
