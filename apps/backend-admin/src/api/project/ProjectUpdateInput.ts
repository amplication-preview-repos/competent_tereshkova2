import { TodoUpdateManyWithoutProjectsInput } from "./TodoUpdateManyWithoutProjectsInput";

export type ProjectUpdateInput = {
  description?: string | null;
  name?: string | null;
  todos?: TodoUpdateManyWithoutProjectsInput;
};
