import { ProjectWhereUniqueInput } from "../project/ProjectWhereUniqueInput";
import { TagCreateNestedManyWithoutTodosInput } from "./TagCreateNestedManyWithoutTodosInput";
import { UserWhereUniqueInput } from "../user/UserWhereUniqueInput";

export type TodoCreateInput = {
  description?: string | null;
  dueDate?: Date | null;
  isCompleted?: boolean | null;
  project?: ProjectWhereUniqueInput | null;
  tags?: TagCreateNestedManyWithoutTodosInput;
  title?: string | null;
  user?: UserWhereUniqueInput | null;
};
