import { db } from "@/lib/db";
import { CreateQuestionInput, UpdateQuestionInput } from "@/lib/validations/question.schema";

export class QuestionService {
  /**
   * Get all active subjects, optionally filtered by student stream
   */
  static async getSubjects(stream?: string) {
    const where: any = { isActive: true };
    if (stream && stream !== "undecided") {
      where.OR = [{ stream: "both" }, { stream }];
    }

    return db.subject.findMany({
      where,
      include: {
        topics: {
          select: {
            id: true,
            name: true,
            description: true,
            questionCount: true,
          },
        },
      },
      orderBy: { name: "asc" },
    });
  }

  /**
   * Get subject details with its topics
   */
  static async getSubjectById(id: string) {
    return db.subject.findUnique({
      where: { id },
      include: {
        topics: {
          include: {
            _count: {
              select: { questions: { where: { isActive: true } } },
            },
          },
        },
      },
    });
  }

  /**
   * Generate a random quiz set for a student.
   * CRITICAL SECURITY RULE: The correct_option and explanation are stripped!
   */
  static async generateQuiz({
    subjectId,
    topicId,
    count = 10,
    difficulty,
  }: {
    subjectId?: string;
    topicId?: string;
    count?: number;
    difficulty?: string;
  }) {
    const where: any = { isActive: true };

    if (topicId) {
      where.topicId = topicId;
    } else if (subjectId) {
      where.topic = { subjectId };
    }

    if (difficulty) {
      where.difficulty = difficulty;
    }

    // Fetch matching questions
    const allQuestions = await db.question.findMany({
      where,
      select: {
        id: true,
        topicId: true,
        year: true,
        stem: true,
        optionA: true,
        optionB: true,
        optionC: true,
        optionD: true,
        imageUrl: true,
        difficulty: true,
        topic: {
          select: {
            name: true,
            subject: {
              select: {
                id: true,
                name: true,
              },
            },
          },
        },
      },
    });

    if (allQuestions.length === 0) {
      return {
        questions: [],
        totalAvailable: 0,
      };
    }

    // Shuffle using Fisher-Yates algorithm
    const shuffled = [...allQuestions];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }

    const selected = shuffled.slice(0, count);

    return {
      questions: selected.map((q) => ({
        id: q.id,
        topicId: q.topicId,
        topicName: q.topic.name,
        subjectId: q.topic.subject.id,
        subjectName: q.topic.subject.name,
        year: q.year,
        stem: q.stem,
        options: {
          a: q.optionA,
          b: q.optionB,
          c: q.optionC,
          d: q.optionD,
        },
        imageUrl: q.imageUrl,
        difficulty: q.difficulty,
      })),
      totalAvailable: allQuestions.length,
    };
  }

  /**
   * Admin: List paginated questions with filters
   */
  static async getAdminQuestions({
    subjectId,
    topicId,
    difficulty,
    search,
    page = 1,
    limit = 15,
  }: {
    subjectId?: string;
    topicId?: string;
    difficulty?: string;
    search?: string;
    page?: number;
    limit?: number;
  }) {
    const where: any = { isActive: true };

    if (topicId) {
      where.topicId = topicId;
    } else if (subjectId) {
      where.topic = { subjectId };
    }

    if (difficulty) {
      where.difficulty = difficulty;
    }

    if (search) {
      where.stem = { contains: search };
    }

    const [questions, total] = await Promise.all([
      db.question.findMany({
        where,
        include: {
          topic: {
            include: {
              subject: true,
            },
          },
          _count: {
            select: { attempts: true },
          },
        },
        skip: (page - 1) * limit,
        take: limit,
        orderBy: { createdAt: "desc" },
      }),
      db.question.count({ where }),
    ]);

    return {
      questions,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  /**
   * Admin: Create a new question
   */
  static async createQuestion(data: CreateQuestionInput, authorId?: string) {
    const question = await db.question.create({
      data: {
        topicId: data.topicId,
        year: data.year,
        stem: data.stem,
        optionA: data.optionA,
        optionB: data.optionB,
        optionC: data.optionC,
        optionD: data.optionD,
        correctOption: data.correctOption,
        explanation: data.explanation,
        difficulty: data.difficulty,
        imageUrl: data.imageUrl || null,
        createdBy: authorId || null,
      },
    });

    // Increment topic question count
    await db.topic.update({
      where: { id: data.topicId },
      data: { questionCount: { increment: 1 } },
    });

    return question;
  }

  /**
   * Admin: Update question
   */
  static async updateQuestion(id: string, data: UpdateQuestionInput) {
    return db.question.update({
      where: { id },
      data,
    });
  }

  /**
   * Admin: Soft-delete question
   */
  static async softDeleteQuestion(id: string) {
    const question = await db.question.update({
      where: { id },
      data: { isActive: false },
    });

    await db.topic.update({
      where: { id: question.topicId },
      data: { questionCount: { decrement: 1 } },
    });

    return question;
  }
}
