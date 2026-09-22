const assert = require("assert");

/**
 * Unit test for the 4-rule recommendation engine logic
 * Rule 1: Untouched subject (total_attempts = 0)
 * Rule 2: Critically weak subject (accuracy < 40%)
 * Rule 3: Weak subject (40% - 65% accuracy)
 * Rule 4: Least recently practiced
 */

function evaluateRecommendationRule(subjectStats) {
  // Rule 1
  const untouched = subjectStats.filter((s) => s.totalAttempts === 0);
  if (untouched.length > 0) {
    return { rule: 1, subject: untouched[0].subjectName };
  }

  // Rule 2
  const criticallyWeak = subjectStats
    .filter((s) => s.accuracyPct < 40)
    .sort((a, b) => a.accuracyPct - b.accuracyPct);
  if (criticallyWeak.length > 0) {
    return { rule: 2, subject: criticallyWeak[0].subjectName };
  }

  // Rule 3
  const weak = subjectStats
    .filter((s) => s.accuracyPct >= 40 && s.accuracyPct <= 65)
    .sort((a, b) => a.accuracyPct - b.accuracyPct);
  if (weak.length > 0) {
    return { rule: 3, subject: weak[0].subjectName };
  }

  // Rule 4
  const sortedByRecency = [...subjectStats].sort((a, b) => a.lastPracticedAt - b.lastPracticedAt);
  return { rule: 4, subject: sortedByRecency[0].subjectName };
}

function runTests() {
  console.log("🧪 Running Recommendation Engine Unit Tests...");

  // Test 1: Untouched subject prioritizes Rule 1
  const test1Stats = [
    { subjectName: "Physics", totalAttempts: 15, accuracyPct: 80, lastPracticedAt: 100 },
    { subjectName: "Chemistry", totalAttempts: 0, accuracyPct: 0, lastPracticedAt: 0 },
  ];
  const res1 = evaluateRecommendationRule(test1Stats);
  assert.strictEqual(res1.rule, 1);
  assert.strictEqual(res1.subject, "Chemistry");
  console.log("  ✓ Rule 1: Untouched subject selected correctly");

  // Test 2: Critically weak (<40%) prioritizes Rule 2
  const test2Stats = [
    { subjectName: "Physics", totalAttempts: 20, accuracyPct: 35, lastPracticedAt: 200 },
    { subjectName: "Mathematics", totalAttempts: 30, accuracyPct: 75, lastPracticedAt: 300 },
  ];
  const res2 = evaluateRecommendationRule(test2Stats);
  assert.strictEqual(res2.rule, 2);
  assert.strictEqual(res2.subject, "Physics");
  console.log("  ✓ Rule 2: Critically weak subject (<40%) prioritized correctly");

  // Test 3: Moderate weak (40-65%) prioritizes Rule 3
  const test3Stats = [
    { subjectName: "English", totalAttempts: 20, accuracyPct: 55, lastPracticedAt: 200 },
    { subjectName: "Mathematics", totalAttempts: 30, accuracyPct: 85, lastPracticedAt: 300 },
  ];
  const res3 = evaluateRecommendationRule(test3Stats);
  assert.strictEqual(res3.rule, 3);
  assert.strictEqual(res3.subject, "English");
  console.log("  ✓ Rule 3: Weak subject in 40-65% range selected correctly");

  // Test 4: All subjects >65% prioritizes least recently practiced (Rule 4)
  const test4Stats = [
    { subjectName: "Physics", totalAttempts: 40, accuracyPct: 85, lastPracticedAt: 100 },
    { subjectName: "Mathematics", totalAttempts: 40, accuracyPct: 90, lastPracticedAt: 500 },
  ];
  const res4 = evaluateRecommendationRule(test4Stats);
  assert.strictEqual(res4.rule, 4);
  assert.strictEqual(res4.subject, "Physics");
  console.log("  ✓ Rule 4: Least recently practiced subject selected when all masteries high");

  console.log("✅ All Recommendation Engine unit tests passed successfully!\n");
}

runTests();
