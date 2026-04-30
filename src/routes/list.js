const express = require("express")
const cookieParser = require("cookie-parser");
const { addlist, getlist, UpdateList, DeleteList, getonetoshow } = require("../controllers/list")
const { listvalidator, validator } = require("../middleware/validate")
const authorization = require("../middleware/authorization")
const listrouter = express.Router()
listrouter.post("/addlist",authorization,validator,addlist)
listrouter.get("/home/list",authorization,getlist)
listrouter.post("/update/:id",authorization,listvalidator,validator,UpdateList)
listrouter.get("/userlist/:id",authorization, getonetoshow)
listrouter.delete("/delete/:id",authorization,DeleteList)
module.exports = listrouter