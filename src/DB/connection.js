import { Sequelize } from "sequelize";

// Option 3: Passing parameters separately (other dialects)
export const sequelize = new Sequelize("aqar", "root", "root", {
  host: "localhost",
  port: "3306",
  dialect: "mysql",
});

  export const connectionDB = async () => {
    try {
      await sequelize.authenticate();
      console.log("Connection has been established successfully.");
    } catch (error) {
      console.error("Unable to connect to the database:", error);
    }
  };

export const syncTable = async () => {
  try {
    await sequelize.sync({force:false , alter:false});
    console.log("Table have been sync sucessfully");
  } catch (error) {
    console.error("Table have not been sync sucessfully", error);
  }
};
