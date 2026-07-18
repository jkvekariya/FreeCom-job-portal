const { PrismaClient } = require('@prisma/client');
const bcrypt = require("bcryptjs");
const prisma = new PrismaClient();

async function main() {
    const hashedPassword = await bcrypt.hash("password123", 10);
    const company = await prisma.company.updateMany({
        where: { email: "recruiter@google.com" },
        data: { password: hashedPassword },
    });
    console.log("Updated passwords:", company.count);
}

main()
    .catch(console.error)
    .finally(() => prisma.$disconnect());
