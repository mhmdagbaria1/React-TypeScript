
import { Sequelize } from "sequelize-typescript";
import config from "config";

import User from "../models/User";
import Follow from "../models/Follow";
import Post from "../models/Post";
import Comment from "../models/Comment";

const sequelize = process.env.DATABASE_URL
    ? new Sequelize(process.env.DATABASE_URL, {
        dialect: "postgres",
        models: [User, Follow, Post, Comment],
        logging: false,
        dialectOptions: {
            ssl: {
                require: true,
                rejectUnauthorized: false
            }
        }
    })
    : new Sequelize({
        ...config.get("postgres"),
        models: [User, Follow, Post, Comment]
    });

export default sequelize;
