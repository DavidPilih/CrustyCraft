const express = require("express")
const userControler = require("../controlers/userControler")
const router = express()

router.route("/")
.get((req, res)=>{
        res.json({
        message: "Zdravo iz backend-a",
        status: "OK"
    });
})
router.post("/register", userControler.createNewUser)

module.exports = router;