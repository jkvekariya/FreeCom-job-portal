const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
    const company = await prisma.company.findUnique({ where: { email: "recruiter@google.com" } });
    console.log("COMPANY ID:", company ? company.id : "Not Found");
    const apps = await prisma.application.findMany({ where: { job: { companyId: company.id } } });
    console.log("APPS COUNT:", apps.length);
    const msgs = await prisma.message.findMany();
    console.log("MESSAGES COUNT:", msgs.length);
    console.log("MESSAGES:", JSON.stringify(msgs, null, 2));
}

main().catch(console.error).finally(() => prisma.$disconnect());
