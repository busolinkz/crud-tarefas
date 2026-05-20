import fs from "node:fs/promises";

const dbPath = new URL('../db.json', import.meta.url);

export class Database {
    #database = {};

    constructor() {
        fs.readFile(dbPath, 'utf-8').then((data) => {
            this.#database = JSON.parse(data);
        }).catch(() => {
            this.#persist();
        })
    }

    #persist() {
        fs.writeFile(dbPath, JSON.stringify(this.#database));
    }

    select(table, search) {
        let data = this.#database[table] ?? [];

        if (search) {
            data = data.filter(row => {
                return Object.entries(search).some(([key, value]) => {
                    return row[key].toLowerCase().includes(value.toLowerCase());
                })
            })
        }

        return data;
    }

    insert(table, data) {
        const dataToInsert = {
            ...data,
            created_at: new Date(),
            updated_at: new Date(),
        }

        if (Array.isArray(this.#database[table])) {
            this.#database[table].push(dataToInsert)
        } else {
            this.#database[table] = [dataToInsert];
        }

        this.#persist();

        return dataToInsert;
    }

    update(table, id, data) {
        if (!this.#database[table]) {
            throw new Error(`Table '${table}' doesn't exists.`)
        }

        const rowIndex = this.#database[table].findIndex(row => row.id === id);
        const hasEntity = rowIndex !== -1;
        if (!hasEntity) {
            throw new Error(`Entity not found.`);
        }

        this.#database[table][rowIndex] = { id, ...data, updated_at: new Date() };
        this.#persist();
    }

    delete(table, id) {
        if (!this.#database[table]) {
            throw new Error(`Table '${table}' doesn't exists.`)
        }

        const rowIndex = this.#database[table].findIndex(row => row.id === id);

        const hasEntity = rowIndex !== -1;
        if (!hasEntity) {
            throw new Error(`Entity not found.`);
        }

        this.#database[table].splice(rowIndex, 1);
        this.#persist();
    }
}