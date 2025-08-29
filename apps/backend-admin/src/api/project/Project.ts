import { Todo } from "../todo/Todo";

export type Project = {
  createdAt: Date;
  description: string | null;
  id: string;
  name: string | null;
  todos?: Array<Todo>;
  updatedAt: Date;
};
