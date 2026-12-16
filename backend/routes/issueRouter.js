const express = require("express");
const issueController = require("../controllers/issueController");
const mainRouter = require("./mainRouter");

const issueRouter = express.Router();

issueRouter.post("/issue/create", issueController.createIssue);
issueRouter.put("/issue/update/:id", issueController.updateIssue);
issueRouter.delete("/login", issueController.deleteIssue);
issueRouter.get("/issue/all", issueController.getAllIssue);
issueRouter.get("/issue/:id", issueController.getIssueById);

module.exports = issueRouter;
