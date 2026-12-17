import mysql from "mysql2";

export const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "maintainer",
  database: "blog",
  port: 4000,
});

db.connect((error) => {
  if (error) {
    console.error("Database connection failed:", error);
    return;
  }
  console.log("DB connected successfully!");
});
