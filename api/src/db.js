const { Pool } = require("pg");
// use es module here eg:
// import { Pool } from "pg";

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

module.exports = pool;
