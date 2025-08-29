import { ProjectWhereUniqueInput } from "../project/ProjectWhereUniqueInput";
import { TagUpdateManyWithoutTodosInput } from "./TagUpdateManyWithoutTodosInput";
import { UserWhereUniqueInput } from "../user/UserWhereUniqueInput";

export type TodoUpdateInput = {
  description?: string | null;
  dueDate?: Date | null;
  isCompleted?: boolean | null;
  project?: ProjectWhereUniqueInput | null;
  tags?: TagUpdateManyWithoutTodosInput;
  title?: string | null;
  user?: UserWhereUniqueInput | null;
};
