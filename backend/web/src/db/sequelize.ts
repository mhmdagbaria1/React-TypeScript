import { Sequelize } from "sequelize-typescript";
import config from "config";

const sequelize = process.env.DATABASE_URL
    ? new Sequelize(process.env.DATABASE_URL, {
        dialect: "postgres",
        models: [__dirname + "/models"],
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
        models: [__dirname + "/models"]
    });

export default sequelize;