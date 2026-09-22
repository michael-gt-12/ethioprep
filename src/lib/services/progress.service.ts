import { db } from "@/lib/db";
import { SubmitAnswerItem } from "@/lib/validations/quiz.schema";

export interface SubjectStat {
  subjectId: string;
  subjectName: string;
  totalAttempts: number;
  correctCount: number;
  accuracyPct: number;
  avgTimeSeconds: number;
  lastPracticedAt: Date | null;
}

export interface TopicStat {
  topicId: string;
  topicName: string;
  subjectId: string;
  subjectName: string;
  totalAttempts: number;
  correctCount: number;
  accuracyPct: number;
}

export class ProgressService {
  /**
   * Record a full quiz submission from a student.
   * Compares each selected option with the real correct option in the DB.
   */
  static async submitQuiz({
    userId,
    sessionId,
    answers,
  }: {
    userId?: string;
    sessionId: string;
    answers: SubmitAnswerItem[];
  }) {
    const questionIds = answers.map((a) => a.questionId);

    const questions = await db.question.findMany({
      where: { id: { in: questionIds } },
      include: {
        topic: {
          include: {
            subject: true,
          },
        },
      },
    });

    const questionMap = new Map(questions.map((q) => [q.id, q]));

    let correctCount = 0;
    let totalTime = 0;
    const results = [];

    for (const ans of answers) {
      const q = questionMap.get(ans.questionId);
      if (!q) continue;

      const isCorrect = q.correctOption.toLowerCase() === ans.selectedOption.toLowerCase();
      if (isCorrect) correctCount++;
      totalTime += ans.timeSpentSeconds;

      // If student is logged in, persist the attempt
      if (userId) {
        await db.attempt.create({
          data: {
            userId,
            questionId: q.id,
            sessionId,
            selectedOption: ans.selectedOption,
            isCorrect,
            timeSpentSeconds: ans.timeSpentSeconds,
          },
        });
      }

      results.push({
        questionId: q.id,
        stem: q.stem,
        options: {
          a: q.optionA,
          b: q.optionB,
          c: q.optionC,
          d: q.optionD,
        },
        selectedOption: ans.selectedOption,
        correctOption: q.correctOption,
        isCorrect,
        explanation: q.explanation,
        timeSpentSeconds: ans.timeSpentSeconds,
        topicName: q.topic.name,
        subjectName: q.topic.subject.name,
      });
    }

    const totalQuestions = answers.length;
    const accuracyPct = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;

    return {
      sessionId,
      score: correctCount,
      total: totalQuestions,
      accuracyPct,
      totalTimeSeconds: totalTime,
      results,
    };
  }

  /**
   * Compute aggregated subject accuracy statistics for a student.
   */
  static async getStudentSubjectStats(userId: string): Promise<SubjectStat[]> {
    const subjects = await db.subject.findMany({
      where: { isActive: true },
      include: {
        topics: {
          select: { id: true },
        },
      },
    });

    const stats: SubjectStat[] = [];

    for (const sub of subjects) {
      const topicIds = sub.topics.map((t) => t.id);

      const attempts = await db.attempt.findMany({
        where: {
          userId,
          question: { topicId: { in: topicIds } },
        },
        select: {
          isCorrect: true,
          timeSpentSeconds: true,
          attemptedAt: true,
        },
      });

      const totalAttempts = attempts.length;
      const correctCount = attempts.filter((a) => a.isCorrect).length;
      const accuracyPct = totalAttempts > 0 ? Math.round((correctCount / totalAttempts) * 100) : 0;
      const avgTime =
        totalAttempts > 0
          ? Math.round(attempts.reduce((acc, a) => acc + a.timeSpentSeconds, 0) / totalAttempts)
          : 0;

      let lastPracticedAt: Date | null = null;
      if (attempts.length > 0) {
        lastPracticedAt = attempts.reduce((latest, a) =>
          a.attemptedAt > latest ? a.attemptedAt : latest,
          attempts[0].attemptedAt
        );
      }

      stats.push({
        subjectId: sub.id,
        subjectName: sub.name,
        totalAttempts,
        correctCount,
        accuracyPct,
        avgTimeSeconds: avgTime,
        lastPracticedAt,
      });
    }

    return stats;
  }

  /**
   * Compute topic-level accuracy to identify weak topics (<50% accuracy)
   */
  static async getStudentTopicStats(userId: string): Promise<TopicStat[]> {
    const topics = await db.topic.findMany({
      include: {
        subject: true,
      },
    });

    const topicStats: TopicStat[] = [];

    for (const top of topics) {
      const attempts = await db.attempt.findMany({
        where: {
          userId,
          question: { topicId: top.id },
        },
        select: { isCorrect: true },
      });

      if (attempts.length === 0) continue;

      const total = attempts.length;
      const correct = attempts.filter((a) => a.isCorrect).length;
      const accuracyPct = Math.round((correct / total) * 100);

      topicStats.push({
        topicId: top.id,
        topicName: top.name,
        subjectId: top.subject.id,
        subjectName: top.subject.name,
        totalAttempts: total,
        correctCount: correct,
        accuracyPct,
      });
    }

    return topicStats;
  }

  /**
   * Calculate consecutive practice streak in days.
   */
  static async calculateStreak(userId: string): Promise<number> {
    const attempts = await db.attempt.findMany({
      where: { userId },
      select: { attemptedAt: true },
      orderBy: { attemptedAt: "desc" },
    });

    if (attempts.length === 0) return 0;

    const uniqueDates = new Set<string>();
    for (const a of attempts) {
      const dateStr = a.attemptedAt.toISOString().split("T")[0];
      uniqueDates.add(dateStr);
    }

    const sortedDates = Array.from(uniqueDates).sort().reverse();
    const today = new Date().toISOString().split("T")[0];
    const yesterday = new Date(Date.now() - 86400000).toISOString().split("T")[0];

    // Check if the student practiced today or yesterday
    if (!sortedDates.includes(today) && !sortedDates.includes(yesterday)) {
      return 0;
    }

    let streak = 0;
    let expectedDate = new Date(sortedDates[0]);

    for (const dStr of sortedDates) {
      const curDate = new Date(dStr);
      const diffDays = Math.round((expectedDate.getTime() - curDate.getTime()) / (1000 * 3600 * 24));
      if (diffDays <= 1) {
        streak++;
        expectedDate = curDate;
      } else {
        break;
      }
    }

    return streak;
  }

  /**
   * Get recent quiz sessions for the student feed.
   */
  static async getRecentSessions(userId: string, limit = 5) {
    const attempts = await db.attempt.findMany({
      where: { userId },
      include: {
        question: {
          include: {
            topic: {
              include: {
                subject: true,
              },
            },
          },
        },
      },
      orderBy: { attemptedAt: "desc" },
      take: limit * 15,
    });

    // Group attempts by sessionId
    const sessionMap = new Map<string, any>();

    for (const a of attempts) {
      if (!sessionMap.has(a.sessionId)) {
        sessionMap.set(a.sessionId, {
          sessionId: a.sessionId,
          subjectName: a.question.topic.subject.name,
          topicName: a.question.topic.name,
          attemptedAt: a.attemptedAt,
          total: 0,
          correct: 0,
        });
      }

      const sess = sessionMap.get(a.sessionId);
      sess.total++;
      if (a.isCorrect) sess.correct++;
    }

    const sessions = Array.from(sessionMap.values()).slice(0, limit);
    return sessions.map((s) => ({
      ...s,
      accuracyPct: s.total > 0 ? Math.round((s.correct / s.total) * 100) : 0,
    }));
  }

  /**
   * Full dashboard summary for a student.
   */
  static async getStudentSummary(userId: string) {
    const [subjectStats, topicStats, streak, recentSessions, totalAttemptsCount] =
      await Promise.all([
        this.getStudentSubjectStats(userId),
        this.getStudentTopicStats(userId),
        this.calculateStreak(userId),
        this.getRecentSessions(userId, 5),
        db.attempt.count({ where: { userId } }),
      ]);

    const totalCorrect = subjectStats.reduce((acc, s) => acc + s.correctCount, 0);
    const overallAccuracy =
      totalAttemptsCount > 0 ? Math.round((totalCorrect / totalAttemptsCount) * 100) : 0;

    // Weak areas: topics with accuracy < 50% sorted by lowest accuracy
    const weakAreas = topicStats
      .filter((t) => t.accuracyPct < 50)
      .sort((a, b) => a.accuracyPct - b.accuracyPct);

    return {
      totalQuestionsAnswered: totalAttemptsCount,
      overallAccuracy,
      streak,
      subjectStats,
      weakAreas,
      recentSessions,
    };
  }
}
