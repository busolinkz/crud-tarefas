import { Database } from "./database.js";
import { buildRoutePath } from "./utils/build-route-paths.js";

const db = new Database();
export const routes = [
    {
        method: "GET",
        path: buildRoutePath("/tasks"),
        handler: (req, res) => {

        }
    },
]