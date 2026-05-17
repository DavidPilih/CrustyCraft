const express = require("express")
const userControler = require("../controlers/userControler")
const router = express()

router.get("/all", userControler.showAllUsers)
router.post("/register", userControler.createNewUser)

module.exports = router;