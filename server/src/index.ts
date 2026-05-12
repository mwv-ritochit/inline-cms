import { connect } from "./config/db.config.js";
import expressApp from "./expressApp.js";
import { env } from "./utils/env.util.js";


async function startServer() {
    // connect db
    try {
        await connect(env.MONGO_URI);
        console.log("Conected to MongoDB!")

        expressApp.listen(env.PORT, () => {
            console.log(`Server listening on: http://localhost:${env.PORT}`);
        });

        process.on("uncaughtException", async (err) => {
            console.log("UNCAUGHT_EXCEPTION: ", err);
            process.exit(1);
        });
    } catch (error) {
        console.error("Failed to start server: ", error);
        process.exit(1);
    }
}

startServer().then(() => {
    console.log("Serveris up!");
});