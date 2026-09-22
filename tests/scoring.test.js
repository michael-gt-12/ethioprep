const assert = require("assert");

/**
 * Unit test for quiz scoring, percentage calculation and streak algorithms
 */

function calculateScore(answers, correctAnswersMap) {
  let correctCount = 0;
  for (const ans of answers) {
    const correctOpt = correctAnswersMap[ans.questionId];
    if (correctOpt && correctOpt.toLowerCase() === ans.selectedOption.toLowerCase()) {
      correctCount++;
    }
  }
  const total = answers.length;
  const accuracyPct = total > 0 ? Math.round((correctCount / total) * 100) : 0;
  return { score: correctCount, total, accuracyPct };
}

function calculateStreakFromDates(uniqueDateStrings, todayStr) {
  if (uniqueDateStrings.length === 0) return 0;
  const sorted = [...uniqueDateStrings].sort().reverse();
  const yesterdayDate = new Date(Date.now() - 86400000).toISOString().split("T")[0];

  if (!sorted.includes(todayStr) && !sorted.includes(yesterdayDate)) {
    return 0;
  }

  let streak = 0;
  let expected = new Date(sorted[0]);

  for (const d of sorted) {
    const cur = new Date(d);
    const diff = Math.round((expected.getTime() - cur.getTime()) / (1000 * 3600 * 24));
    if (diff <= 1) {
      streak++;
      expected = cur;
    } else {
      break;
    }
  }
  return streak;
}

function runScoringTests() {
  console.log("🧪 Running Quiz Scoring & Streak Unit Tests...");

  // Test 1: Scoring calculation
  const correctMap = { q1: "b", q2: "c", q3: "a", q4: "d" };
  const userAnswers = [
    { questionId: "q1", selectedOption: "b" }, // correct
    { questionId: "q2", selectedOption: "c" }, // correct
    { questionId: "q3", selectedOption: "d" }, // wrong
    { questionId: "q4", selectedOption: "d" }, // correct
  ];

  const scoreResult = calculateScore(userAnswers, correctMap);
  assert.strictEqual(scoreResult.score, 3);
  assert.strictEqual(scoreResult.total, 4);
  assert.strictEqual(scoreResult.accuracyPct, 75);
  console.log("  ✓ Scoring: 3/4 correct yielded 75% accuracy correctly");

  // Test 2: Partial/empty submissions
  const emptyResult = calculateScore([], correctMap);
  assert.strictEqual(emptyResult.score, 0);
  assert.strictEqual(emptyResult.total, 0);
  assert.strictEqual(emptyResult.accuracyPct, 0);
  console.log("  ✓ Empty session: safely returned 0 score without division by zero");

  // Test 3: Streak calculation
  const today = new Date().toISOString().split("T")[0];
  const yesterday = new Date(Date.now() - 86400000).toISOString().split("T")[0];
  const twoDaysAgo = new Date(Date.now() - 86400000 * 2).toISOString().split("T")[0];

  const streakResult = calculateStreakFromDates([today, yesterday, twoDaysAgo], today);
  assert.strictEqual(streakResult, 3);
  console.log("  ✓ Streak: 3 consecutive days correctly computed");

  console.log("✅ All Scoring and Streak unit tests passed successfully!\n");
}

runScoringTests();
