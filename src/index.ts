// for now just writing bunch of functions that let us connect with the db
// npm install pg @types/pg  --> for postgress library for nodejs
// set commonjs to module

import { Client } from "pg";

// postgresql://USERNAME:PASSWORD@HOST:PORT/DATABASE
const pgClient = new Client("postgresql://admin:admin123@localhost:5432/mydb");
// or by config method

async function main(){
    console.log("Inside main");
    
    await pgClient.connect();
    console.log("Connected");

    const createQuery = await pgClient.query("INSERT INTO students(name, branch, year) VALUES ('Dev', 'CSE', 2026) ");
    // const createQuery = await pgClient.query("INSERT INTO students(name, branch, year) VALUES ('Dev', 'CSE', 2026) ");
    
    const response = await pgClient.query("SELECT * from students");
    console.log(response.rows);

}
main();