import { Project } from "../project/Project";
import { Tag } from "../tag/Tag";
import { User } from "../user/User";

export type Todo = {
  createdAt: Date;
  description: string | null;
  dueDate: Date | null;
  id: string;
  isCompleted: boolean | null;
  project?: Project | null;
  tags?: Array<Tag>;
  title: string | null;
  updatedAt: Date;
  user?: User | null;
};
