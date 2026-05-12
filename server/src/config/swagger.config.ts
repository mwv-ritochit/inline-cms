import swaggerJSDoc from "swagger-jsdoc";

import { env } from "../utils/env.util.js";

const swaggerDefinition = {
    openapi: "3.0.0",
    info: {
        title: `API Documentation for ${env.PROJECT_NAME}`,
        version: "1.0.0",
        description: `${env.PROJECT_DESC}`,
    },
    servers: [
        {
            url: `http://localhost:${env.PORT}`,
            description: "Local Development",
        },
    ],
    components: {
        securitySchemes: {
            httpBearer: {
                type: "http",
                scheme: "bearer",
            },
        },
    },
    security: [
        {
            httpBearer: [],
        },
    ],
};

const options = {
    swaggerDefinition,
    apis: ["./src/config/swagger.doc.yml"],
};

const swaggerSpec: object = swaggerJSDoc(options);

export { swaggerSpec };
