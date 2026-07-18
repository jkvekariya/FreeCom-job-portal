const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function resetDb() {
    await prisma.application.updateMany({
        where: { status: "Interview" },
        data: { status: "Pending" }
    });
    console.log("Reset applications to Pending successfully.");
}
resetDb().then(() => process.exit(0));
