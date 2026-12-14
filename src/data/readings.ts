export type Reading = {
  id: number;
  title: string;
  completed: boolean;
};

export const readings: Reading[] = [
  { id: 1, title: "Pro Git", completed: false },
  { id: 2, title: "Eloquent JavaScript", completed: true },
  { id: 3, title: "Clean Code", completed: true },
  { id: 4, title: "Clean Architecture", completed: false },
  { id: 5, title: "Refactoring", completed: true },
  { id: 6, title: "The Pragmatic Programmer", completed: true },
  { id: 7, title: "Design Patterns", completed: false },
  { id: 8, title: "Domain-Driven Design", completed: false },
  { id: 9, title: "Working Effectively with Legacy Code", completed: true },
  { id: 10, title: "Designing Data-Intensive Applications", completed: false },
  { id: 11, title: "The Mythical Man-Month", completed: true },
  { id: 12, title: "Code Complete", completed: true },
  { id: 13, title: "Continuous Delivery", completed: false },
  { id: 14, title: "Release It!", completed: false },
  { id: 15, title: "The Phoenix Project", completed: true },
  { id: 16, title: "The DevOps Handbook", completed: false },
  { id: 17, title: "Test Driven Development", completed: true },
  { id: 18, title: "Patterns of Enterprise Application Architecture", completed: false },
  { id: 19, title: "Building Microservices", completed: false },
  { id: 20, title: "Software Engineering at Google", completed: true },
];
