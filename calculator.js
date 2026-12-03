export function calculateResult(marks) {
  if (!Array.isArray(marks) || marks.length !== 5) {
    throw new Error('Enter marks for exactly five subjects');
  }
  if (marks.some((mark) => !Number.isFinite(mark) || mark < 0 || mark > 100)) {
    throw new Error('Each mark must be between 0 and 100');
  }

  const total = marks.reduce((sum, mark) => sum + mark, 0);
  const percentage = total / 5;
  let grade = 'F';

  if (percentage >= 90) grade = 'A';
  else if (percentage >= 75) grade = 'B';
  else if (percentage >= 60) grade = 'C';
  else if (percentage >= 40) grade = 'D';

  return {
    total,
    percentage: Number(percentage.toFixed(2)),
    grade,
    status: percentage >= 40 ? 'Pass' : 'Fail'
  };
}
const=;
