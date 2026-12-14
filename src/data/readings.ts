export type Reading = {
  title: string;
  completed: boolean;
};

export const readings: Reading[] = [
  { title: "Pro Git", completed: false },
  { title: "Eloquent JavaScript", completed: true },
  { title: "Clean Code", completed: true },
  { title: "Clean Architecture", completed: false },
  { title: "Refactoring", completed: true },
  { title: "The Pragmatic Programmer", completed: true },
  { title: "Design Patterns", completed: false },
  { title: "Domain-Driven Design", completed: false },
  { title: "Working Effectively with Legacy Code", completed: true },
  { title: "Designing Data-Intensive Applications", completed: false },
  { title: "The Mythical Man-Month", completed: true },
  { title: "Code Complete", completed: true },
  { title: "Continuous Delivery", completed: false },
  { title: "Release It!", completed: false },
  { title: "The Phoenix Project", completed: true },
  { title: "The DevOps Handbook", completed: false },
  { title: "Test Driven Development", completed: true },
  { title: "Patterns of Enterprise Application Architecture", completed: false },
  { title: "Building Microservices", completed: false },
  { title: "Software Engineering at Google", completed: true },
];
