import { Database } from "./database.js";
import { buildRoutePath } from "./utils/build-route-paths.js";
import uuid, { randomUUID } from "node:crypto"

const ROUTE_KEYS = {
    tasks: "/tasks"
}

const db = new Database();
export const routes = [
    {
        method: "GET",
        path: buildRoutePath(ROUTE_KEYS.tasks),
        handler: (req, res) => {
            const { search } = req.query;
            const tasks = db.select("tasks", search ? {
                title: search,
                description: search
            } : null);

            return res.end(JSON.stringify(tasks));
        }
    },
    {
        method: "POST",
        path: buildRoutePath(ROUTE_KEYS.tasks),
        handler: (req, res) => {
            const title = req?.body?.title;
            const description = req?.body?.description;

            if (!title || !description) {
                return res.writeHead(400).end("The property title or description is missing");
            }

            const newTask = {
                id: randomUUID(),
                title,
                description,
                completed_at: null,
            }

            db.insert("tasks", newTask);

            return res.end(newTask.id);
        }
    },
    {
        method: "PUT",
        path: buildRoutePath(ROUTE_KEYS.tasks + '/:id'),
        handler: (req, res) => {
            const { id } = req?.params;

            if (!id) {
                return res.writeHead(400).end("Id value is missing.");
            }

            const taskToUpdate = db.select("tasks").find((task) => task.id === id);
            if (!taskToUpdate) {
                return res.writeHead(404).end(`Task with id ${id} not found.`);
            }

            const title = req?.body?.title;
            const description = req?.body?.description;

            if (!title && !description) {
                return res.writeHead(400).end("Both properties title and description are missing. Provide at least one of then");
            }

            const newTask = {
                id,
                ...taskToUpdate,
                title: title ? title : taskToUpdate.title,
                description: description ? description : taskToUpdate.description
            }

            db.update("tasks", id, newTask);

            return res.end(id)
        }
    },
    {
        method: "PATCH",
        path: buildRoutePath(`${ROUTE_KEYS.tasks}/:id/complete`),
        handler: (req, res) => {
            const { id } = req?.params;

            if (!id) {
                return res.writeHead(400).end("Id value is missing.");
            }

            const taskToUpdate = db.select("tasks").find((task) => task.id === id);
            if (!taskToUpdate) {
                return res.writeHead(404).end(`Task with id ${id} not found.`);
            }

            const taskWithStatusCompleted = {
                id,
                ...taskToUpdate,
                completed_at: new Date(),
            }

            db.update("tasks", id, taskWithStatusCompleted);

            return res.end(id)
        }
    },
    {
        method: "DELETE",
        path: buildRoutePath(ROUTE_KEYS.tasks + '/:id'),
        handler: (req, res) => {
            const { id } = req?.params;

            if (!id) {
                return res.writeHead(400).end("Id value is missing.");
            }

            const taskToDeleteIndex = db.select("tasks").findIndex((task) => task.id === id);
            if (taskToDeleteIndex === -1) {
                return res.writeHead(404).end(`Task with id ${id} not found.`);
            }

            db.delete("tasks", id);

            return res.end(id)
        }
    },
]