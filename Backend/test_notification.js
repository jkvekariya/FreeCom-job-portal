const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
    const company = await prisma.company.findFirst();
    const user = await prisma.user.findFirst();

    if (!company || !user) {
        console.log("Not enough seed data.");
        return;
    }

    const job = await prisma.job.create({
        data: {
            title: "Real-Time Test Engineer",
            companyName: company.companyName,
            companyId: company.id,
            location: "Remote",
            type: "full-time",
            salary: "$120k",
            experience: "Entry",
            description: "Testing live updates."
        }
    });

    const res = await fetch("http://localhost:4000/api/applications/apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            jobId: job.id,
            userId: user.id,
            experience: "2 years",
            education: "B.S. CS",
            languages: "JS, Node",
            phone: "555-5555"
        })
    });

    const body = await res.json();
    console.log("Application Response:", body);
}

main().catch(console.error).finally(() => prisma.$disconnect());
