#!/usr/bin/env node

const { mkdir, writeFile } = require("node:fs/promises");

async function createAppDirectoryAndFiles(dirName) {
  await mkdir(dirName, { recursive: true }); // returns a directory path
  await writeFile(
    `${dirName}/index.html`,
    `<!DOCTYPE html>
    <html lang='en'><head><meta charset='UTF-8'>
        <meta name='viewport' content='width=device-width, initial-scale=1.0'>
        <title>My App</title>
        <link rel='stylesheet' href='style.css'>
        <body>
            <h1>Hello World</h1>
        </body>
    </html>`
  );

  await writeFile(
    `${dirName}/package.json`,
    `{
    "name": "${dirName}",
    "version": "1.0.0",
    "description": "A basic web app",
    "main": "index.html",
    "scripts": {
      "start": "open index.html"
    },
    "license": "ISC"
}`
  );

  console.log("App created successfully");
}

const name = process.argv[2] || "my-app";
createAppDirectoryAndFiles(name);
