const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
async function checkDb() {
    console.log("Looking up all messages to find the exact ID mismatch...");
    const msgs = await prisma.message.findMany({
        include: { senderUser: true, receiverUser: true, senderCompany: true, receiverCompany: true }
    });
    console.log(JSON.stringify(msgs.map(m => ({
        content: m.content,
        senderU: m.senderUserId,
        senderC: m.senderCompanyId,
        recvU: m.receiverUserId,
        recvC: m.receiverCompanyId
    })), null, 2));
}
checkDb().then(() => process.exit(0));
