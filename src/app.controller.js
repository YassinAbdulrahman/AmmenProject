import authRouter from "./Modules/Auth/auth.controller.js"
import blogRouter from "./Modules/Blog/blog.controller.js"
import userRouter from "./Modules/User/user.controller.js"
import { connectionDB, syncTable } from "./DB/connection.js";
import { UserModel } from "./DB/Models/User.model.js";
const bootstrap = async (app, express) => {

  app.use(express.json());

 

  app.get("/", (req, res) => {
    return res.status(200).json({ message: "Hello From New App" });
  });

  app.use("/api/auth", authRouter);
  app.use("/api/blogs", blogRouter);
  app.use("/api/users", userRouter);

  app.all("/*dummay", (req, res) => {
    return res.status(404).json({ message: "Not Found Handler !!!" });
  });
};

export default bootstrap;
