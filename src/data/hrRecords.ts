type Row = Record<string, string | number>;

export const SALARY: Record<string, Row> = {
  EMP001: { name: "Alice Johnson", base_pay: 145000, bonus_percent: 15, band: "L5" },
  EMP002: { name: "Bob Smith", base_pay: 98000, bonus_percent: 8, band: "L3" },
  EMP003: { name: "Carol Davis", base_pay: 172000, bonus_percent: 20, band: "L6" },
  EMP004: { name: "David Wilson", base_pay: 112000, bonus_percent: 10, band: "L4" },
};

export const RETIREMENT: Record<string, Row> = {
  EMP001: { name: "Alice Johnson", current_age: 46, plan: "401(k)", employee_contribution: "6%", employer_match: "6%", vested_balance: 84200 },
  EMP002: { name: "Bob Smith", current_age: 34, plan: "401(k)", employee_contribution: "4%", employer_match: "4%", vested_balance: 31000 },
  EMP003: { name: "Carol Davis", current_age: 54, plan: "401(k)", employee_contribution: "10%", employer_match: "8%", vested_balance: 156000 },
  EMP004: { name: "David Wilson", current_age: 41, plan: "401(k)", employee_contribution: "5%", employer_match: "5%", vested_balance: 47800 },
};
