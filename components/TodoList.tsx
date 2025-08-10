import { FlatList, Text, TouchableOpacity, View } from "react-native";
import { useAppDispatch, useAppSelector } from "../store";
import { clearAllTodos, clearCompleted } from "../store/todoSlice";
import TodoItem from "./TodoItem";

export default function TodoList() {
  const todos = useAppSelector((state) => state.todo.todos);
  const dispatch = useAppDispatch();


  
  const hasTodos = todos.length > 0;
  const hasCompleted = todos.some((t) => t.completed);

  return (
    <>
      <FlatList
        className="mt-4"
        data={todos}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <TodoItem todo={item} />}
        ItemSeparatorComponent={() => (
          <View className="h-[1px] bg-gray-200 my-2" />
        )}
        ListEmptyComponent={() => (
          <Text className="text-center text-gray-400 mt-4">
            No todos yet. Add one!
          </Text>
        )}
      />

      <View className="flex-row justify-between mt-4">
        <TouchableOpacity
          disabled={!hasCompleted}
          onPress={() => dispatch(clearCompleted())}
          className={`px-4 py-2 rounded-xl ${
            hasCompleted ? "bg-blue-500" : "bg-gray-300"
          }`}
        >
          <Text className="text-white font-semibold">Clear Completed</Text>
        </TouchableOpacity>

        <TouchableOpacity
          disabled={!hasTodos}
          onPress={() => dispatch(clearAllTodos())}
          className={`px-4 py-2 rounded-xl ${
            hasTodos ? "bg-red-500" : "bg-gray-300"
          }`}
        >
          <Text className="text-white font-semibold">Clear All</Text>
        </TouchableOpacity>
      </View>
    </>
  );
}
