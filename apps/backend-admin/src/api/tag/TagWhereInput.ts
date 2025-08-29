import { StringFilter } from "../../util/StringFilter";
import { StringNullableFilter } from "../../util/StringNullableFilter";
import { TodoWhereUniqueInput } from "../todo/TodoWhereUniqueInput";

export type TagWhereInput = {
  id?: StringFilter;
  name?: StringNullableFilter;
  todo?: TodoWhereUniqueInput;
};
