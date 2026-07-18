const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function checkDb() {
    const apps = await prisma.application.findMany({
        include: { job: true }
    });
    console.log("Total Applications in DB:", apps.length);
    if (apps.length > 0) {
        console.log("Sample App Company ID:", apps[0].job.companyId);
    }
}
checkDb().then(() => process.exit(0));
