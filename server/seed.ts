import { openDatabase } from "./database";

const database = openDatabase();
database.close();
console.log("Seeded AI Operator School database.");
