import { Feather } from "@expo/vector-icons";
import { useState } from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { useAppDispatch } from "../store";
import { deleteTodo, toggleTodo } from "../store/todoSlice";
import EditTodo from "./EditTodo";

type TodoProps = {
  todo: {
    id: string;
    text: string;
    completed: boolean;
  };
};

export default function TodoItem({ todo }: TodoProps) {
  const dispatch = useAppDispatch();

  const [isEditing, setIsEditing] = useState(false);

  return (
    <View className="flex-row items-center justify-between mb-2 border-b pb-2">
      <TouchableOpacity
        onPress={() => dispatch(toggleTodo(todo.id))}
        className="flex-row items-center flex-1"
      >
        <Feather
          name={todo.completed ? "check-square" : "square"}
          size={20}
          color={todo.completed ? "green" : "gray"}
          style={{ marginRight: 8 }}
        />
        <Text className={todo.completed ? "line-through text-gray-400" : ""}>
          {todo.text}
        </Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => setIsEditing(true)}>
        <Feather name="edit" size={20} color="blue" />
      </TouchableOpacity>

      <TouchableOpacity onPress={() => dispatch(deleteTodo(todo.id))}>
        <Feather name="trash-2" size={20} color="red" />
      </TouchableOpacity>

      <EditTodo
        visible={isEditing}
        onClose={() => setIsEditing(false)}
        todo={todo}
      />
    </View>
  );
}
