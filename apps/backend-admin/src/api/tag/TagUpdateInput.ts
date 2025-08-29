import { TodoWhereUniqueInput } from "../todo/TodoWhereUniqueInput";

export type TagUpdateInput = {
  name?: string | null;
  todo?: TodoWhereUniqueInput | null;
};
