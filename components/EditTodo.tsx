import { useEffect, useState } from "react";
import {
  Modal,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useAppDispatch } from "../store";
import { editTodo } from "../store/todoSlice";

type EditTodoProps = {
  visible: boolean;
  onClose: () => void;
  todo: Todo;
};
export default function EditTodo({ visible, onClose, todo }: EditTodoProps) {
  const [text, setText] = useState(todo.text);
  const dispatch = useAppDispatch();

  // Sync state when the todo changes
  useEffect(() => {
    setText(todo.text);
  }, [todo]);

  const handleSave = () => {
    if (text.trim().length > 0) {
      dispatch(editTodo({ id: todo.id, newText: text.trim() }));
      onClose();
    }
  };

  return (
    <Modal transparent visible={visible} animationType="slide">
      <View className="flex-1 justify-center border border-gray-500 items-center bg-black/50">
        <View className="bg-white p-4 rounded-lg w-80">
          <TextInput
            value={text}
            onChangeText={setText}
            className="border border-gray-300 rounded p-2 mb-3"
            placeholder="Edit todo"
          />
          <View
            style={styles.iconRow}
            className="flex-row justify-end space-x-3"
          >
            <TouchableOpacity style={styles.iconButton} onPress={onClose}>
              <Text className="text-red-500">Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.iconButton} onPress={handleSave}>
              <Text className="text-blue-500">Save</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}
const styles = StyleSheet.create({
  iconRow: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 15, // real gap that works on RN 0.71+
  },
  iconButton: {
    padding: 6,
  },
});
