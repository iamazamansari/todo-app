import AntDesign from "@expo/vector-icons/AntDesign";
import { useState } from "react";
import { TextInput, TouchableOpacity, View } from "react-native";
import { useAppDispatch } from "../store";
import { addTodo } from "../store/todoSlice";

export default function TodoInput() {
  const [text, setText] = useState("");
  const dispatch = useAppDispatch();

  const handleAdd = () => {
    if (text.trim().length > 0) {
      dispatch(addTodo(text));
      setText("");
    }
  };

  return (
    <View className="flex-row items-center m-3 mt-5 border border-gray-500 rounded-xl bg-white px-2">
      <TextInput
        value={text}
        onChangeText={setText}
        placeholder="Enter a todo"
        className="flex-1 py-4 border-b border-gray-500"
      />
      <TouchableOpacity
        onPress={handleAdd}
        className="justify-center items-center p-2 mr-2"
      >
        <AntDesign name="pluscircle" size={22} color="black" />
      </TouchableOpacity>
    </View>
  );
}
