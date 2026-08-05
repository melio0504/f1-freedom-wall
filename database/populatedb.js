#!/usr/bin/env node

import pool from "./db.js";

const SQL = `
  DROP TABLE IF EXISTS posts CASCADE;
  DROP TABLE IF EXISTS users CASCADE;

  CREATE TABLE users (
      id SERIAL PRIMARY KEY,
      username VARCHAR(30) NOT NULL UNIQUE,
      email VARCHAR(255) NOT NULL UNIQUE,
      password_hash TEXT NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE posts (
      id SERIAL PRIMARY KEY,
      user_id INTEGER NOT NULL,
      content TEXT NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

      CONSTRAINT fk_user
          FOREIGN KEY (user_id)
          REFERENCES users(id)
          ON DELETE CASCADE
  );

  INSERT INTO users (username, email, password_hash)
  VALUES
  ('lewis', 'lewis@example.com', '$2b$12$examplehash'),
  ('max', 'max@example.com', '$2b$12$examplehash');

  INSERT INTO posts (user_id, content)
  VALUES
  (1, 'McLaren has the strongest race pace.'),
  (2, 'The FIA should reconsider track limits.');
  `;

async function main() {
  console.log("Seeding database...");

  try {
    await pool.query(SQL);
    console.log("Database seeded successfully.");
  } catch (err) {
    console.error(err);
  } finally {
    await pool.end();
  }
}

main();