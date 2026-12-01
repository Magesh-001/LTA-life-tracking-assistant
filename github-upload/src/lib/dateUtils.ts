// Real Date Calculations & Streak Algorithm (Zero-Start Honesty)

export function getTodayDateString(): string {
  const d = new Date();
  return formatDateToISO(d);
}

export function formatDateToISO(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function formatFriendlyDate(dateStr: string): string {
  if (!dateStr) return '';
  const [y, m, d] = dateStr.split('-').map(Number);
  const date = new Date(y, m - 1, d);
  return date.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
}

export function formatShortDate(dateStr: string): string {
  if (!dateStr) return '';
  const [y, m, d] = dateStr.split('-').map(Number);
  const date = new Date(y, m - 1, d);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  });
}

/**
 * Calculates current streak and longest streak from real date logs.
 * Returns { currentStreak: 0, longestStreak: 0 } when no logs exist.
 */
export function calculateStreakFromDates(loggedDates: string[]): {
  currentStreak: number;
  longestStreak: number;
} {
  if (!loggedDates || loggedDates.length === 0) {
    return { currentStreak: 0, longestStreak: 0 };
  }

  // Deduplicate and sort descending (most recent first)
  const uniqueDates = Array.from(new Set(loggedDates)).sort((a, b) => b.localeCompare(a));
  if (uniqueDates.length === 0) {
    return { currentStreak: 0, longestStreak: 0 };
  }

  const todayStr = getTodayDateString();
  const today = new Date(todayStr);
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayStr = formatDateToISO(yesterday);

  // Check if current streak is active (logged today or yesterday)
  const hasLoggedToday = uniqueDates.includes(todayStr);
  const hasLoggedYesterday = uniqueDates.includes(yesterdayStr);

  let currentStreak = 0;

  if (hasLoggedToday || hasLoggedYesterday) {
    let checkDate = hasLoggedToday ? new Date(today) : new Date(yesterday);
    while (true) {
      const checkStr = formatDateToISO(checkDate);
      if (uniqueDates.includes(checkStr)) {
        currentStreak++;
        checkDate.setDate(checkDate.getDate() - 1);
      } else {
        break;
      }
    }
  }

  // Calculate longest historical streak
  const ascendingDates = [...uniqueDates].sort((a, b) => a.localeCompare(b));
  let longestStreak = 0;
  let tempStreak = 0;
  let prevDate: Date | null = null;

  for (const dateStr of ascendingDates) {
    const [y, m, d] = dateStr.split('-').map(Number);
    const currDate = new Date(y, m - 1, d);

    if (!prevDate) {
      tempStreak = 1;
    } else {
      const diffTime = currDate.getTime() - prevDate.getTime();
      const diffDays = Math.round(diffTime / (1000 * 60 * 60 * 24));

      if (diffDays === 1) {
        tempStreak++;
      } else if (diffDays > 1) {
        tempStreak = 1;
      }
    }

    if (tempStreak > longestStreak) {
      longestStreak = tempStreak;
    }
    prevDate = currDate;
  }

  return {
    currentStreak,
    longestStreak: Math.max(longestStreak, currentStreak),
  };
}
