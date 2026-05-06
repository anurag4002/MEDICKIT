const { db } = require("../lib/prisma");

console.log("Available Prisma models:");
console.log(Object.keys(db).filter(key => !key.startsWith("_")));
process.exit(0);
