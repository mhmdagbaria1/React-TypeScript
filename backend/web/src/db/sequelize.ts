import { Sequelize } from "sequelize-typescript";
import config from "config";
import User from "../models/User";
import Follow from "../models/Follow";
import Post from "../models/Post";
import Comment from "../models/Comment";

const sequelize = new Sequelize({
    ...config.get("postgres"),
    models: [User, Follow, Post, Comment]
});

export default sequelize;
