// This script recursively searches for folders named "bin" or "obj" and deletes them.

const fs = require('fs');
const path = require('path');


if(process.argv.length === 2) {
    console.log(process.argv);
    console.error("Error: Please provide a path as an argument.");
    process.exit(1);
}
else
{
    const folderPath = process.argv[2];
    console.log('searching files to clean...');
    const matches = findFoldersRecursive(folderPath);
    console.log(`Total folders deleted: ${matches.length}`);
}


function findFoldersRecursive(startPath, results = []) {
    if (!fs.existsSync(startPath)) return results;

    const entries = fs.readdirSync(startPath, { withFileTypes: true });

    for (const entry of entries) {
        const fullPath = path.join(startPath, entry.name);

        if (entry.isDirectory()) {

            // check folder name
            if (entry.name === 'bin' || entry.name === 'obj') {
                fs.rmSync(fullPath, { recursive: true, force: true });
                console.log("Deleted:", fullPath);
                results.push(fullPath);
                continue;
            }

            // search inside this folder
            findFoldersRecursive(fullPath, results);
        }
    }

    return results;
}


