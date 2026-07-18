const { PrismaClient } = require('@prisma/client');
const bcrypt = require("bcryptjs");
const prisma = new PrismaClient();

async function main() {
    console.log("Starting DB seed...");

    // 1. Get the existing User (vasu)
    const user = await prisma.user.findFirst();
    if (!user) {
        console.log("Error: No user found. Please register a user first.");
        return;
    }
    console.log("Found User:", user.email);

    // 2. Create a Company
    const hashedPassword = await bcrypt.hash("password123", 10);
    const company = await prisma.company.upsert({
        where: { email: "recruiter@google.com" },
        update: {
            password: hashedPassword
        },
        create: {
            companyName: "Google",
            email: "recruiter@google.com",
            password: hashedPassword,
            website: "https://google.com",
            location: "Mountain View, CA",
            role: "company"
        }
    });
    console.log("Created Company:", company.companyName);

    // 3. Create a Job for that Company
    const job = await prisma.job.create({
        data: {
            title: "Senior Frontend Engineer",
            companyName: company.companyName,
            companyId: company.id,
            location: "Remote",
            type: "full-time",
            salary: "$150k - $200k",
            description: "Looking for an expert React developer."
        }
    });
    console.log("Created Job:", job.title);

    // 4. Create an Application (User applies to Job)
    const app = await prisma.application.create({
        data: {
            jobId: job.id,
            userId: user.id,
            status: "Pending",
            experience: "5 years",
            education: "BSc Computer Science",
            phone: "1234567890"
        }
    });
    console.log("Created Application for User:", user.email);

    // 5. Create the Initial Automated Message (Applicant -> Company)
    const initialMessage = await prisma.message.create({
        data: {
            content: `Hi! I have just applied for the ${job.title} position. I look forward to hearing from you.`,
            senderUserId: user.id,
            senderCompanyId: null,
            receiverUserId: null,
            receiverCompanyId: company.id,
        }
    });
    console.log("Created Initial Message.");

    console.log("\n--- SEED COMPLETE ---");
    console.log("You can now log in as Company (recruiter@google.com / password123) or User to test the chat.");
}

main()
    .catch(e => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
