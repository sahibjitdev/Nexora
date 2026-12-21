const mongoose = require("mongoose");
const Repository = require("../models/repoModel");
const User = require("../models/userModel");
const Issue = require("../models/issueModel");

async function createRepository(req, res) {
  const { owner, name, issues, content, description, visibility } = req.body;

  try {
    if (!name) {
      return res.status(400).json({ error: "Repository name is required!" });
    }
    if (!mongoose.Types.ObjectId.isValid(owner)) {
      return res.status(400).json({ error: "Invalid User ID!" });
    }

    const newRepository = new Repository({
      name,
      description,
      visibility,
      owner,
      content,
      issues,
    });

    const result = await newRepository.save();
    res.status(201).json({
      message: "Repository created!",
      repositoryID: result._id,
    });
  } catch (err) {
    console.error("Error during repository creation : ", err.message);
    res.status(500).send("Server error");
  }
}

async function getAllRepository(req, res) {
  try {
    const repositories = await Repository.find({})
      .populate("owner")
      .populate("issues");

    res.json(repositories);
  } catch (err) {
    console.error("Error during fetching repository : ", err.message);
    res.status(500).send("Server error");
  }
}

async function fetchRepositoryById(req, res) {
  const { id } = req.params;
  try {
    const repository = await Repository.find({ _id: id })
      .populate("owner")
      .populate("issues");

    res.json(repository);
  } catch (err) {
    console.error("Error during fetching repository : ", err.message);
    res.status(500).send("Server error");
  }
}

async function fetchRepositoryByName(req, res) {
  const { repoName } = req.params.name;
  try {
    const repository = await Repository.find({ name: repoName })
      .populate("owner")
      .populate("issues");
    res.json(repository);
  } catch (err) {
    console.error("Error during fetching repository : ", err.message);
    res.status(500).send("Server error");
  }
}

async function fetchRepositoryForCurrentUser(req, res) {
  const userId =
    req.params.userID || req.params.userId || req.params.id || req.user;

  if (!userId) {
    return res.status(400).json({ error: "Missing user ID!" });
  }

  try {
    const repositories = await Repository.find({ owner: userId })
      .populate("owner")
      .populate("issues");

    return res.status(200).json({
      message: "Repositories fetched!",
      repositories,
    });
  } catch (err) {
    console.error("Error during fetching user repository : ", err.message);
    return res.status(500).send("Server error");
  }
}

async function updateRepositoryById(req, res) {
  const { id } = req.params;
  const { content, description } = req.body;

  try {
    const repository = await Repository.findById(id);

    if (!repositories || repositories.length == 0) {
      return res.status(404).json({ error: "Repository not Found!" });
    }

    repository.content.push(content);
    repository.description = description;

    const updateRepository = await repository.save();

    res.json({
      message: "Repository updated succesfully!",
      repository: updateRepository,
    });
  } catch (err) {
    console.error("Error during updating repository : ", err.message);
    res.status(500).send("Server error");
  }
}

async function toggleVisibiliyById(req, res) {
  const { id } = req.params;

  try {
    const repository = await Repository.findById(id);

    if (!repositories || repositories.length == 0) {
      return res.status(404).json({ error: "Repository not Found!" });
    }

    repository.content.push(content);
    repository.description = description;

    repository.visibility = !repository.visibility;

    res.json({
      message: "Repository visibility updated succesfully!",
      repository: updateRepository,
    });
  } catch (err) {
    console.error(
      "Error during updating visibility of repository : ",
      err.message,
    );
    res.status(500).send("Server error");
  }
}

async function deleteRepositoryById(req, res) {
  const { id } = req.params;
  try {
    const repository = await Repository.findByIdAndDelete(id);

    if (!repository) {
      return res.status(400).json({ error: "Repository not found!" });
    }
    res.json({ message: "Repository deleted successfully!" });
  } catch (err) {
    console.error(
      "Error during updating visibility of repository : ",
      err.message,
    );
    res.status(500).send("Server error");
  }
}

module.exports = {
  createRepository,
  getAllRepository,
  fetchRepositoryById,
  fetchRepositoryByName,
  fetchRepositoryForCurrentUser,
  updateRepositoryById,
  toggleVisibiliyById,
  deleteRepositoryById,
};
