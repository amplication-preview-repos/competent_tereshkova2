import * as React from "react";
import {
  Edit,
  SimpleForm,
  EditProps,
  TextInput,
  ReferenceInput,
  SelectInput,
} from "react-admin";
import { TodoTitle } from "../todo/TodoTitle";

export const TagEdit = (props: EditProps): React.ReactElement => {
  return (
    <Edit {...props}>
      <SimpleForm>
        <TextInput label="name" source="name" />
        <ReferenceInput source="todo.id" reference="Todo" label="Todo">
          <SelectInput optionText={TodoTitle} />
        </ReferenceInput>
      </SimpleForm>
    </Edit>
  );
};
