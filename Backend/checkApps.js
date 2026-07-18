const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function checkDb() {
    const apps = await prisma.application.findMany({
        where: { status: "Interview" },
        include: { user: true, job: true }
    });
    console.log("Total Interview Apps:", apps.length);
    apps.forEach(app => {
        console.log(`Job: ${app.job.title} | User: ${app.user.userName}`);
        console.log(`Interview Date: ${app.interviewDate}, Time: ${app.interviewTime}, Link: ${app.interviewLink}`);
        console.log('---');
    });
}
checkDb().then(() => process.exit(0));
