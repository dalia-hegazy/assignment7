import express from "express";
import { userRouter, postRouter, commentRouter } from "./modules/index.js";
import { port } from "../config/config.service.js";
import { checkDBConnection, checkDBSync } from "./DB/connection.js";

const bootStrap = async () => {
    const app = express();

    app.use(express.json());

    await checkDBConnection();
    await checkDBSync(); 

    app.use("/users", userRouter);
    app.use("/posts", postRouter);
    app.use("/comments", commentRouter);

   // ✅ New code
app.use((req, res) => {
    res.status(404).json({ message: "page not found" });
});
    app.use((error, req, res, next) => {
        const status = error?.cause?.status ?? 500;
        return res.status(status).json({
            error,
            message: error.message || "Internal Server Error",
            stack: error.stack
        });
    });

    app.listen(port, () => {
        console.log("server is running on port", port);
    });
}
export default bootStrap;