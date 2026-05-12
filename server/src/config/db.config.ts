import mongoose from "mongoose";

let connection: typeof mongoose | null = null

async function connect(connectionURI: string): Promise<typeof mongoose> {
    try {
        if (connection) {
            return connection;
        }

        mongoose.set("strictQuery", false);
        connection = await mongoose.connect(connectionURI);

        return connection;
    } catch (error) {
        console.error("MongoDB error: ", error);
        process.exit(1);
    }
};

function getConnectionState(readyState: number): string {
    switch (readyState) {
        case 0:
            return "Disconnected";
        case 1:
            return "Connected";
        case 2:
            return "Connecting";
        case 3:
            return "Disconnecting";
        default:
            return "Uninitialized";
    }
};

function isValidConnectionURI(connectionURI: string): boolean {
    // check for invalid uri string
    if (connectionURI.substring(0, 14) !== "mongodb+srv://" && connectionURI.substring(0, 10) !== "mongodb://")
        return false;
    return true;
};

export { connect, getConnectionState, isValidConnectionURI };
