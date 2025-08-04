export function calculateReservePay({
  employmentType,
  monthlySalary,
  miluimDays,
  includeShamapBonus,
}) {
  const MIN_DAILY = 321.07;
  const MAX_DAILY = 1689.83;
  const SHAMAP_BONUS = 133.33;

  const days = Number(miluimDays) || 0;
  const salary = Number(monthlySalary) || 0;

  let dailyRate;

  if (employmentType === "shahir") {
    dailyRate = (salary * 3) / 90;
  } else if (employmentType === "atzmai") {
    dailyRate = ((salary * 12) / 365) * 1.25;
  } else {
    dailyRate = MIN_DAILY;
  }

  dailyRate = Math.max(MIN_DAILY, Math.min(MAX_DAILY, dailyRate));

  const basePay = dailyRate * days;
  const fullWeeks = Math.floor(days / 7);
  const weekBonus = fullWeeks * dailyRate * 0.4;
  const shamapBonus = includeShamapBonus ? days * SHAMAP_BONUS : 0;
  const totalPay = basePay + weekBonus + shamapBonus;

  return {
    dailyRate,
    basePay,
    weekBonus,
    shamapBonus,
    totalPay,
  };
}
