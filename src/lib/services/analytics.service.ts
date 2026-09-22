import { db } from "@/lib/db";

export interface ReadinessScore {
  scorePct: number;
  readinessLevel: "High" | "Competitive" | "Developing" | "Foundational";
  targetUniversityTier: string;
}

export class AnalyticsService {
  /**
   * Estimate a student's readiness level for Ethiopian public university placement
   * based on overall accuracy and question difficulty distribution.
   */
  static async computeReadinessScore(userId: string): Promise<ReadinessScore> {
    const attempts = await db.attempt.findMany({
      where: { userId },
      include: {
        question: { select: { difficulty: true } },
      },
    });

    if (attempts.length === 0) {
      return {
        scorePct: 0,
        readinessLevel: "Foundational",
        targetUniversityTier: "Diagnostic Needed",
      };
    }

    let weightedPoints = 0;
    let maxWeightedPoints = 0;

    for (const a of attempts) {
      const weight = a.question.difficulty === "hard" ? 3 : a.question.difficulty === "medium" ? 2 : 1;
      maxWeightedPoints += weight;
      if (a.isCorrect) weightedPoints += weight;
    }

    const scorePct = Math.round((weightedPoints / maxWeightedPoints) * 100);

    let readinessLevel: "High" | "Competitive" | "Developing" | "Foundational" = "Foundational";
    let targetUniversityTier = "Foundational Prep";

    if (scorePct >= 80) {
      readinessLevel = "High";
      targetUniversityTier = "Tier 1: ASTU, AAU (Engineering, Medicine)";
    } else if (scorePct >= 65) {
      readinessLevel = "Competitive";
      targetUniversityTier = "Tier 1-2: Hawassa, Bahir Dar, Jimma";
    } else if (scorePct >= 50) {
      readinessLevel = "Developing";
      targetUniversityTier = "Tier 2-3 Public Universities";
    }

    return {
      scorePct,
      readinessLevel,
      targetUniversityTier,
    };
  }
}
