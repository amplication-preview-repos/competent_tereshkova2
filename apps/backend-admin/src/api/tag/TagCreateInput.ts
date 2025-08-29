import { TodoWhereUniqueInput } from "../todo/TodoWhereUniqueInput";

export type TagCreateInput = {
  name?: string | null;
  todo?: TodoWhereUniqueInput | null;
};
