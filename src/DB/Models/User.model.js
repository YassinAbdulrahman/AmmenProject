import { sequelize } from "../connection.js";
import { DataTypes } from "sequelize";

export const UserModel = sequelize.define(
    "User", 
{
    id:{
        type:DataTypes.INTEGER,
        primaryKey:true,
        autoIncrement:true,
        allowNull:false,
    },
    first_name:{
        type:DataTypes.STRING,
        allowNull:false,
    },
      first_name:{
        type:DataTypes.STRING,
        allowNull:false,
    },
      email:{
        type:DataTypes.STRING,
        allowNull:false,
        unique:true
    },
      password:{
        type:DataTypes.STRING,
        allowNull:false,
    },
    gender:{
        type:DataTypes.ENUM,
        values:["Male","Female"],
        defaultValue:"Male"
    },
    DOB:{
        type:DataTypes.DATE,
    }, 
    confirm_email:{
        type:DataTypes.BOOLEAN,
        defaultValue:false
    },
    delete_at:{
        type:DataTypes.DATE,
        allowNull:true,
        defaultValue: null
    }

} , {
    timestamps: true,
    updatedAt:"ontimeupdate",
})