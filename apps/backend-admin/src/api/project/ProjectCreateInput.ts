import { TodoCreateNestedManyWithoutProjectsInput } from "./TodoCreateNestedManyWithoutProjectsInput";

export type ProjectCreateInput = {
  description?: string | null;
  name?: string | null;
  todos?: TodoCreateNestedManyWithoutProjectsInput;
};
