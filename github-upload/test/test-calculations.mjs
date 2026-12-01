import assert from 'node:assert';
import {
  calculateStreakFromDates,
  formatDateToISO,
  getTodayDateString,
} from '../src/lib/dateUtils.ts';
import {
  initialZeroState,
  defaultGuestSession,
  getClientMemoryDiagnostics,
} from '../src/lib/storage.ts';

console.log('--- RUNNING LTA CORE LOGIC & CALCULATION TESTS ---');

// 1. Zero-start verification
console.log('Test 1: Zero-Start Honesty Verification');
assert.strictEqual(initialZeroState.trackers.length, 0, 'Trackers must start at 0');
assert.strictEqual(initialZeroState.trackerEntries.length, 0, 'Tracker entries must start at 0');
assert.strictEqual(initialZeroState.tasks.length, 0, 'Tasks must start at 0');
assert.strictEqual(initialZeroState.habits.length, 0, 'Habits must start at 0');
assert.strictEqual(initialZeroState.habitLogs.length, 0, 'Habit logs must start at 0');
assert.strictEqual(initialZeroState.goals.length, 0, 'Goals must start at 0');
assert.strictEqual(initialZeroState.studySessions.length, 0, 'Study sessions must start at 0');
assert.strictEqual(initialZeroState.fitnessActivities.length, 0, 'Fitness activities must start at 0');
assert.strictEqual(initialZeroState.financeTransactions.length, 0, 'Finance transactions must start at 0');
assert.strictEqual(initialZeroState.memories.length, 0, 'Memories must start at 0');
console.log('✓ Initial state is strictly zero (no fake sample data)');

// 2. Streak calculations from real dates
console.log('\nTest 2: Real-Date Streak Calculations');

// 2a. Empty logs
const emptyStreak = calculateStreakFromDates([]);
assert.strictEqual(emptyStreak.currentStreak, 0);
assert.strictEqual(emptyStreak.longestStreak, 0);
console.log('✓ Empty logs yield streak: 0');

// 2b. Logged today only
const todayStr = getTodayDateString();
const todayOnly = calculateStreakFromDates([todayStr]);
assert.strictEqual(todayOnly.currentStreak, 1);
assert.strictEqual(todayOnly.longestStreak, 1);
console.log('✓ Logged today only yields streak: 1');

// 2c. Logged today and yesterday
const dYesterday = new Date();
dYesterday.setDate(dYesterday.getDate() - 1);
const yesterdayStr = formatDateToISO(dYesterday);

const twoDays = calculateStreakFromDates([todayStr, yesterdayStr]);
assert.strictEqual(twoDays.currentStreak, 2);
assert.strictEqual(twoDays.longestStreak, 2);
console.log('✓ Logged today & yesterday yields streak: 2');

// 2d. Missed yesterday and today (broken streak)
const dOld1 = new Date();
dOld1.setDate(dOld1.getDate() - 4);
const dOld2 = new Date();
dOld2.setDate(dOld2.getDate() - 5);
const dOld3 = new Date();
dOld3.setDate(dOld3.getDate() - 6);

const brokenStreak = calculateStreakFromDates([
  formatDateToISO(dOld1),
  formatDateToISO(dOld2),
  formatDateToISO(dOld3),
]);
assert.strictEqual(brokenStreak.currentStreak, 0, 'Missed days must drop current streak to 0');
assert.strictEqual(brokenStreak.longestStreak, 3, 'Historical longest streak must be preserved');
console.log('✓ Broken streak correctly sets currentStreak: 0, preserves longestStreak: 3');

// 3. Auth session defaults & client memory diagnostics
console.log('\nTest 3: Auth Session & Client Memory System');
assert.strictEqual(defaultGuestSession.isAuthenticated, false, 'Default guest session must not be authenticated');
assert.strictEqual(defaultGuestSession.user, null, 'Default guest user must be null');
assert.strictEqual(defaultGuestSession.rememberMe, false, 'Default rememberMe must be false');
console.log('✓ Default guest session verified');

// 4. Client memory diagnostics
console.log('\nTest 4: Client Memory Diagnostics Verification');
const diag = getClientMemoryDiagnostics(initialZeroState);
assert.strictEqual(diag.totalItems, 0, 'Zero-start diagnostics totalItems must be 0');
assert.ok(typeof diag.estimatedSizeKb === 'number', 'Estimated size must be numeric');
assert.ok(typeof diag.lastSavedAt === 'string', 'lastSavedAt must be a string timestamp');
console.log('✓ Client memory diagnostics successfully verified');

console.log('\n======================================================');
console.log('ALL LTA CORE CALCULATION & ZERO-START TESTS PASSED! 🚀');
console.log('======================================================');
