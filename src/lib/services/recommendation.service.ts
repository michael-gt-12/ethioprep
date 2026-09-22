import { db } from "@/lib/db";
import { ProgressService } from "./progress.service";

export interface RecommendationResult {
  subjectId: string;
  subjectName: string;
  topicId: string;
  topicName: string;
  reason: string;
  accuracyPct?: number;
}

export class RecommendationService {
  /**
   * Computes the adaptive recommendation for a student based on PRD §9.1:
   * Rule 1: Untouched subject (total_attempts = 0)
   * Rule 2: Critically weak subject (< 40% accuracy)
   * Rule 3: Weak subject (40% - 65% accuracy)
   * Rule 4: Least recently practiced subject
   */
  static async compute(userId: string): Promise<RecommendationResult> {
    const subjectStats = await ProgressService.getStudentSubjectStats(userId);
    const topicStats = await ProgressService.getStudentTopicStats(userId);

    if (subjectStats.length === 0) {
      // Fallback if no subjects exist yet
      const firstTopic = await db.topic.findFirst({
        include: { subject: true },
      });

      return {
        subjectId: firstTopic?.subjectId || "",
        subjectName: firstTopic?.subject?.name || "General",
        topicId: firstTopic?.id || "",
        topicName: firstTopic?.name || "Foundational Practice",
        reason: "Start your EUEE preparation journey with diagnostic practice questions.",
      };
    }

    let targetSubject = subjectStats[0];
    let reasonTemplate = "";

    // RULE 1: Untouched subject? (total_attempts = 0)
    const untouchedSubjects = subjectStats.filter((s) => s.totalAttempts === 0);
    if (untouchedSubjects.length > 0) {
      targetSubject = untouchedSubjects[0];
      reasonTemplate = `You haven't practiced any questions in ${targetSubject.subjectName} yet. Take a diagnostic quiz to assess your readiness.`;
    } else {
      // RULE 2: Critically weak subject? (< 40% accuracy)
      const criticallyWeak = subjectStats
        .filter((s) => s.accuracyPct < 40)
        .sort((a, b) => a.accuracyPct - b.accuracyPct);

      if (criticallyWeak.length > 0) {
        targetSubject = criticallyWeak[0];
        reasonTemplate = `Your accuracy in ${targetSubject.subjectName} is currently ${targetSubject.accuracyPct}%. Focusing on high-yield questions here will yield the largest score boost.`;
      } else {
        // RULE 3: Weak subject? (40% - 65% accuracy)
        const weak = subjectStats
          .filter((s) => s.accuracyPct >= 40 && s.accuracyPct <= 65)
          .sort((a, b) => a.accuracyPct - b.accuracyPct);

        if (weak.length > 0) {
          targetSubject = weak[0];
          reasonTemplate = `You have moderate mastery in ${targetSubject.subjectName} (${targetSubject.accuracyPct}% accuracy). Targeted practice will push you into the top percentile.`;
        } else {
          // RULE 4: Least recently practiced?
          const sortedByRecency = [...subjectStats].sort((a, b) => {
            const timeA = a.lastPracticedAt ? new Date(a.lastPracticedAt).getTime() : 0;
            const timeB = b.lastPracticedAt ? new Date(b.lastPracticedAt).getTime() : 0;
            return timeA - timeB;
          });

          targetSubject = sortedByRecency[0];
          reasonTemplate = `You haven't revised ${targetSubject.subjectName} recently. Keep your knowledge sharp with a quick refresher session.`;
        }
      }
    }

    // Now select the best topic within the chosen subject
    const subjectTopics = await db.topic.findMany({
      where: { subjectId: targetSubject.subjectId },
      include: {
        _count: { select: { questions: { where: { isActive: true } } } },
      },
    });

    const topicsWithAccuracy = subjectTopics.map((top) => {
      const stat = topicStats.find((t) => t.topicId === top.id);
      return {
        topicId: top.id,
        topicName: top.name,
        accuracyPct: stat ? stat.accuracyPct : -1, // -1 means untouched
        totalAttempts: stat ? stat.totalAttempts : 0,
      };
    });

    // Priority: untouched topic in subject -> lowest accuracy topic
    topicsWithAccuracy.sort((a, b) => {
      if (a.totalAttempts === 0 && b.totalAttempts > 0) return -1;
      if (b.totalAttempts === 0 && a.totalAttempts > 0) return 1;
      return a.accuracyPct - b.accuracyPct;
    });

    const targetTopic = topicsWithAccuracy[0] || {
      topicId: subjectTopics[0]?.id || "",
      topicName: subjectTopics[0]?.name || "General",
      accuracyPct: targetSubject.accuracyPct,
    };

    return {
      subjectId: targetSubject.subjectId,
      subjectName: targetSubject.subjectName,
      topicId: targetTopic.topicId,
      topicName: targetTopic.topicName,
      accuracyPct: targetSubject.accuracyPct,
      reason: reasonTemplate,
    };
  }
}
