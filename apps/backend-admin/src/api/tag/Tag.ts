import { Todo } from "../todo/Todo";

export type Tag = {
  createdAt: Date;
  id: string;
  name: string | null;
  todo?: Todo | null;
  updatedAt: Date;
};
