const express = require("express");
const {
  RegisterNewUser,
  Login,
  GetAllUser,
} = require("../controllers/UserController");

const router = express.Router();
router.post("/", RegisterNewUser);
router.post("/Login", Login);
router.get("/", GetAllUser);

// router.get("/", GetAllTask);

// router.get("/:id", GetSingleTask);

// router.put("/:id", UpdateSingleTask);

// router.delete("/:id", DeleteSingleTask);

module.exports = router;
