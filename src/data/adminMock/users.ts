const departments = ["Engineering", "Product", "Design", "HR", "Finance", "Marketing", "Operations", "Legal"];
const roles = ["admin", "recruiter", "hr_head", "hr_team", "panel", "requirement_owner", "candidate"];

function randDate(daysAgo: number) {
  const d = new Date();
  d.setDate(d.getDate() - Math.floor(Math.random() * daysAgo));
  return d.toISOString();
}

const firstNames = [
  "Sarah", "Arjun", "Fatima", "Wei", "Priya", "James", "Aisha", "Carlos",
  "Lina", "Ravi", "Sophie", "Omar", "Yuki", "Daniel", "Meera", "Thomas",
  "Nadia", "Ahmed", "Elena", "Raj", "Hannah", "Vikram", "Zara", "Leo",
  "Ananya", "Marcus", "Layla", "Ivan", "Diya", "Noah", "Sana", "Ethan",
  "Hana", "Kian", "Rina", "Oscar", "Tara", "Felix", "Maya", "Adam",
  "Noor", "Sam", "Amira", "Ben", "Kavya", "Luke", "Farah", "Alex", "Isha", "Ryan"
];
const lastNames = [
  "Khan", "Mehta", "Al-Rashid", "Chen", "Sharma", "O'Brien", "Patel", "Mendez",
  "Johansson", "Kumar", "Martin", "Farooq", "Tanaka", "Wilson", "Reddy", "Brown",
  "Hassan", "Al-Sayed", "Petrov", "Gupta", "Lee", "Singh", "Ahmad", "Fischer",
  "Desai", "Jones", "Nair", "Volkov", "Kapoor", "Davis", "Malik", "Wright",
  "Yamada", "Ali", "Rao", "Taylor", "Cruz", "Müller", "Joshi", "Adams",
  "Hussain", "Clark", "Bhatia", "Scott", "Agarwal", "Harris", "Sheikh", "Turner", "Iyer", "Nelson"
];

export interface MockUser {
  id: string;
  name: string;
  email: string;
  role: string;
  department: string;
  status: "Active" | "Disabled";
  lastLogin: string;
  createdAt: string;
}

export const initialUsers: MockUser[] = Array.from({ length: 50 }, (_, i) => {
  const first = firstNames[i];
  const last = lastNames[i];
  return {
    id: `user-${String(i + 1).padStart(3, "0")}`,
    name: `${first} ${last}`,
    email: `${first.toLowerCase()}.${last.toLowerCase().replace(/[^a-z]/g, "")}@company.com`,
    role: roles[i % roles.length],
    department: departments[i % departments.length],
    status: i % 7 === 0 ? "Disabled" as const : "Active" as const,
    lastLogin: randDate(30),
    createdAt: randDate(365),
  };
});
