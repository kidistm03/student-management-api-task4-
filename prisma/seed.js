const prisma = require("../config/prisma");
const { hashPassword } = require("../utils/hashPassword");

async function main() {
    const adminEmail = process.env.ADMIN_EMAIL.toLowerCase();

    // Check whether the admin already exists
    const existingAdmin = await prisma.user.findUnique({
        where: { email: adminEmail }
    });

    if (existingAdmin) {
        console.log("Admin account already exists.");
        return;
    }

    // Hash the admin password
    const hashedPassword = await hashPassword(process.env.ADMIN_PASSWORD);

    // Create the admin account
    await prisma.user.create({
        data: {
            name: process.env.ADMIN_NAME,
            email: adminEmail,
            password: hashedPassword,
            role: "admin"
        }
    });

    console.log("Admin account created successfully.");
}

main()
    .catch((error) => {
        console.error("Seeding failed:", error);
        process.exitCode = 1;
    })
    .finally(async () => {
        await prisma.$disconnect();
    });