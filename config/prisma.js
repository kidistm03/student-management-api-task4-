
const { PrismaClient } = require('@prisma/client');

// Create one Prisma Client instance
const prisma = new PrismaClient();

// Export it so other files can use it
module.exports = prisma;
