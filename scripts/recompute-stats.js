const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

async function recomputePlatformStats() {
  console.log("⚙️  Starting platform statistics synchronization...");

  const topics = await prisma.topic.findMany();

  let updatedTopics = 0;
  for (const topic of topics) {
    const count = await prisma.question.count({
      where: { topicId: topic.id, isActive: true },
    });

    if (topic.questionCount !== count) {
      await prisma.topic.update({
        where: { id: topic.id },
        data: { questionCount: count },
      });
      updatedTopics++;
    }
  }

  const [totalUsers, totalAttempts, totalActiveQuestions] = await Promise.all([
    prisma.user.count(),
    prisma.attempt.count(),
    prisma.question.count({ where: { isActive: true } }),
  ]);

  console.log(`✅ Synchronized ${topics.length} topics (${updatedTopics} counts updated).`);
  console.log(`📊 Current State: ${totalActiveQuestions} active questions, ${totalUsers} users, ${totalAttempts} total attempts.`);
}

recomputePlatformStats()
  .catch((e) => {
    console.error("Error during stats synchronization:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
