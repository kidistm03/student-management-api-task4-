const prisma = require("../config/prisma");
const { hashPassword } = require("../utils/hashPassword");

async function main() {
    const name = process.env.ADMIN_NAME;
    const email = process.env.ADMIN_EMAIL.toLowerCase();
    const password = process.env.ADMIN_PASSWORD;

    // Hash the admin password
    const hashedPassword = await hashPassword(password);

    // Check whether the admin already exists
    const existingAdmin = await prisma.user.findUnique({
        where: { email }
    });

    if (existingAdmin) {
        // Update the existing admin account
        await prisma.user.update({
            where: { email },
            data: {
                name,
                password: hashedPassword,
                role: "admin"
            }
        });

        console.log("Admin account updated successfully.");
    } else {
        // Create a new admin account
        await prisma.user.create({
            data: {
                name,
                email,
                password: hashedPassword,
                role: "admin"
            }
        });

        console.log("Admin account created successfully.");
    }
}

main()
    .catch((error) => {
        console.error("Seeding failed:", error);
        process.exitCode = 1;
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
