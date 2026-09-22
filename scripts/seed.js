const { PrismaClient } = require("@prisma/client");
const bcrypt = require("bcryptjs");

const prisma = new PrismaClient();

const { physicsQuestions } = require("./compiled_data/physicsQuestions.js");
const { mathQuestions } = require("./compiled_data/mathQuestions.js");
const { englishQuestions } = require("./compiled_data/englishQuestions.js");
const { chemistryQuestions } = require("./compiled_data/chemistryQuestions.js");

async function main() {
  console.log("🌱 Starting EthioPrep database seeding...");

  // 1. Clean existing records safely
  await prisma.attempt.deleteMany();
  await prisma.question.deleteMany();
  await prisma.topic.deleteMany();
  await prisma.subject.deleteMany();
  await prisma.user.deleteMany();

  // 2. Create Pre-seeded Users
  const studentPassword = await bcrypt.hash("Password123!", 10);
  const adminPassword = await bcrypt.hash("Admin123!", 10);

  const studentDawit = await prisma.user.create({
    data: {
      name: "Dawit Alemayehu",
      email: "dawit@ethioprep.com",
      passwordHash: studentPassword,
      role: "student",
      stream: "science",
      school: "Adama Secondary School",
      grade: 12,
    },
  });

  const teacherTigist = await prisma.user.create({
    data: {
      name: "Tigist Haile",
      email: "tigist@ethioprep.com",
      passwordHash: adminPassword,
      role: "teacher",
      school: "ASTU Preparatory Academy",
    },
  });

  console.log("✅ Seeded Users: Dawit (student), Tigist (teacher/admin)");

  // 3. Create Subjects
  const subjectsData = [
    {
      name: "Physics",
      nameAm: "ፊዚክስ",
      stream: "science",
      description: "Master Mechanics, Electromagnetism, Thermodynamics, and Optics with authentic national exam questions.",
      iconUrl: "/icons/physics.svg",
    },
    {
      name: "Mathematics",
      nameAm: "ሂሳብ",
      stream: "both",
      description: "Comprehensive practice for Algebra, Calculus, Analytical Geometry, Vectors, and Matrices.",
      iconUrl: "/icons/math.svg",
    },
    {
      name: "English",
      nameAm: "እንግሊዝኛ",
      stream: "both",
      description: "Excel in Grammar, Sentence Structure, Vocabulary, Reading Comprehension, and Communication Skills.",
      iconUrl: "/icons/english.svg",
    },
    {
      name: "Chemistry",
      nameAm: "ኬሚስትሪ",
      stream: "science",
      description: "Deep-dive into Atomic Theory, Chemical Equilibrium, Thermodynamics, and Organic Reactions.",
      iconUrl: "/icons/chemistry.svg",
    },
  ];

  const subjectsMap = new Map();
  for (const s of subjectsData) {
    const subject = await prisma.subject.create({ data: s });
    subjectsMap.set(s.name, subject);
  }
  console.log(`✅ Seeded ${subjectsMap.size} Subjects`);

  // 4. Create Topics
  const topicsData = [
    // Physics
    { subject: "Physics", name: "Kinematics & Dynamics", description: "Motion, forces, momentum, energy, circular motion, and Newton's laws." },
    { subject: "Physics", name: "Electromagnetism & Circuits", description: "Electric fields, potential, Gauss's law, DC/AC circuits, and magnetic induction." },
    { subject: "Physics", name: "Thermodynamics & Optics", description: "Laws of thermodynamics, heat engines, wave optics, mirrors, and lenses." },

    // Math
    { subject: "Mathematics", name: "Algebra & Functions", description: "Polynomials, rational functions, exponential & logarithmic functions, sequences." },
    { subject: "Mathematics", name: "Calculus & Analytical Geometry", description: "Limits, derivatives, integrals, tangents, conic sections, and coordinate geometry." },
    { subject: "Mathematics", name: "Vectors & Matrices", description: "Dot and cross products, 2D/3D vectors, determinants, inverses, and systems of linear equations." },

    // English
    { subject: "English", name: "Grammar & Structure", description: "Tenses, conditionals, passives, relative clauses, reported speech, and subjunctive mood." },
    { subject: "English", name: "Vocabulary & Usage", description: "Synonyms, antonyms, collocations, idiomatic expressions, and prefixes/suffixes." },

    // Chemistry
    { subject: "Chemistry", name: "Atomic Structure & Bonding", description: "Quantum numbers, electron configurations, periodic trends, and chemical bonds." },
    { subject: "Chemistry", name: "Chemical Equilibrium & Kinetics", description: "Rate laws, Le Chatelier's principle, acid-base equilibrium, and electrochemistry." },
    { subject: "Chemistry", name: "Organic Chemistry & Polymers", description: "Hydrocarbons, functional groups, reaction mechanisms, and polymers." },
  ];

  const topicsMap = new Map();
  for (const t of topicsData) {
    const parentSub = subjectsMap.get(t.subject);
    if (!parentSub) continue;
    const topic = await prisma.topic.create({
      data: {
        name: t.name,
        description: t.description,
        subjectId: parentSub.id,
      },
    });
    topicsMap.set(t.name, topic);
  }
  console.log(`✅ Seeded ${topicsMap.size} Topics`);

  // 5. Seed Questions from datasets
  const allQuestionDatasets = [
    ...physicsQuestions,
    ...mathQuestions,
    ...englishQuestions,
    ...chemistryQuestions,
  ];

  let questionCount = 0;
  const createdQuestions = [];

  for (const q of allQuestionDatasets) {
    const topic = topicsMap.get(q.topicName);
    if (!topic) {
      console.warn(`Topic not found for question: ${q.topicName}`);
      continue;
    }

    const created = await prisma.question.create({
      data: {
        topicId: topic.id,
        year: q.year,
        stem: q.stem,
        optionA: q.optionA,
        optionB: q.optionB,
        optionC: q.optionC,
        optionD: q.optionD,
        correctOption: q.correctOption,
        explanation: q.explanation,
        difficulty: q.difficulty,
        imageUrl: q.imageUrl || null,
        createdBy: teacherTigist.id,
      },
    });
    createdQuestions.push(created);
    questionCount++;
  }

  // Update question counts per topic
  for (const [name, topic] of topicsMap.entries()) {
    const count = await prisma.question.count({ where: { topicId: topic.id } });
    await prisma.topic.update({
      where: { id: topic.id },
      data: { questionCount: count },
    });
  }

  console.log(`✅ Seeded ${questionCount} Questions across all subjects`);

  // 6. Seed Realistic Demo Attempts for Dawit (Student)
  // Dawit practiced Physics and Math, so the dashboard shows rich analytics immediately!
  console.log("📊 Seeding realistic initial student attempts for Dawit...");
  const sampleQuestions = createdQuestions.slice(0, 25);
  const sessionId1 = "session-demo-001";
  const sessionId2 = "session-demo-002";

  for (let i = 0; i < sampleQuestions.length; i++) {
    const q = sampleQuestions[i];
    const isCorrect = i % 3 !== 0; // ~66% accuracy
    const selectedOption = isCorrect
      ? q.correctOption
      : q.correctOption === "a"
      ? "b"
      : "a";

    await prisma.attempt.create({
      data: {
        userId: studentDawit.id,
        questionId: q.id,
        sessionId: i < 12 ? sessionId1 : sessionId2,
        selectedOption,
        isCorrect,
        timeSpentSeconds: 25 + (i * 3) % 40,
        attemptedAt: new Date(Date.now() - (sampleQuestions.length - i) * 3600 * 1000 * 6),
      },
    });
  }
  console.log(`✅ Seeded 25 practice attempts for Dawit`);

  console.log("🎉 Seeding completed successfully!");
}

main()
  .catch((e) => {
    console.error("Error during seeding:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
