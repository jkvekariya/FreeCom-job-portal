const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
    console.log("Users:", await prisma.user.count());
    console.log("Companies:", await prisma.company.count());
    console.log("Jobs:", await prisma.job.count());
    console.log("Applications:", await prisma.application.count());
    console.log("Messages:", await prisma.message.count());
}

main().catch(console.error).finally(() => prisma.$disconnect());
