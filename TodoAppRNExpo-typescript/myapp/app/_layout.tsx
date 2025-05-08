import 'react-native-reanimated'; // Must be at the top
import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect, useState } from 'react';
import { Text, View, StyleSheet, TextInput, Pressable, FlatList, TouchableOpacity, Modal } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Todo } from '../components/TodoInterface'

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [todoInput, setTodoInput] = useState<string>('');
  const [todos, setTodos] = useState<Todo[]>([]);
  //Editing Tood state
  const [editingTodo, setEditingTodo] = useState<Todo | null>(null);
  // DelTodo state
  const [modalVisible, setModalVisible] = useState(false); // For showing modal
  const [selectedTodoId, setSelectedTodoId] = useState<string | null>(null);
  
  useEffect(()=>{
    const loadTodos = async()=>{
      try {
        const storedTodos = await AsyncStorage.getItem('usertodos');
        if(storedTodos){
          const paresedTodos = JSON.parse(storedTodos);
          setTodos(paresedTodos);
        }
        
      } catch (error) {
        console.log(error);
      }
    }
    loadTodos();
  },[todos])
  // Handle Adding a Todo
  const handleAddTodo = async () => {
    try {
      if (!todoInput.trim()) return;
      const newTodo: Todo = {
        id: Math.random().toString(36).substring(3),
        text: todoInput.trim(),
      };
      // setTodos([...todos, newTodo]);
      await AsyncStorage.setItem('usertodos', JSON.stringify([...todos, newTodo]));
      setTodos([...todos, newTodo]);
      setTodoInput('');
    } catch (error) {
      console.log(error);
    }
  };



  // Handle Editing a Todo
  const handleEditTodo = (item: Todo) => {
    setEditingTodo(item);
  };

  // Handle Updating a Todo
  const handleUpdateTodo = async() => {
    if (!editingTodo) return;
    const editTodo = todos.map((todo:Todo)=>
      todo.id == editingTodo.id ? { ...todo, text: editingTodo.text } : todo
    )
    await AsyncStorage.setItem("usertodos",JSON.stringify(editTodo));
    setEditingTodo(null);
  };

  // Handle Deleting a Todo
  // Open Delete Confirmation Modal
  const openDeleteModal = (id: string) => {
    setSelectedTodoId(id);
    setModalVisible(true);
  };

  // Handle Deleting a Todo
  const handleDel = async() => {
    if (selectedTodoId) {
      const remaingTodos = todos.filter((todo) => todo.id !== selectedTodoId)
      await AsyncStorage.setItem('usertodos', JSON.stringify(remaingTodos));
      setTodos(remaingTodos)
    }
    setModalVisible(false);
    setSelectedTodoId(null);
  };

  // Load custom fonts
  const [loaded] = useFonts({
    SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
  });

  useEffect(() => {
    if (loaded) {
      SplashScreen.hideAsync();
    }
  }, [loaded]);

  if (!loaded) {
    return null;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>TodoApp</Text>

      {editingTodo ? (
        <>
          <TextInput
            style={styles.input}
            value={editingTodo.text || ""}
            onChangeText={(text) => {
              setEditingTodo(
                (prevTodo) => (prevTodo ? { ...prevTodo, text } : null)
              );
            }}

          />
          <Pressable style={styles.updateTodo} onPress={handleUpdateTodo} >
            <Text style={styles.addtodotext}>Edit Todo</Text>
          </Pressable>
        </>
      ) : (
        <>
          <TextInput
            style={styles.input}
            placeholder="Enter a task"
            onChangeText={setTodoInput}
            value={todoInput}
          />
          <Pressable onPress={handleAddTodo} style={styles.addtodoButton}>
            <Text style={styles.addtodotext}>Add Todo</Text>
          </Pressable>
        </>
      )}

      {/* Render Todo List */}
      <FlatList
        data={todos}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.todoItemParent}>
            <Text>{item.text}</Text>
            <View style={styles.actionsContainer}>
              <TouchableOpacity onPress={() => handleEditTodo(item)}>
                <Text style={{ fontSize: 18 }}>✏️</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => openDeleteModal(item.id)}>
                <Text style={{ fontSize: 18 }}>❌</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />

      {/* Delete Confirmation Modal */}
      <Modal transparent={true} visible={modalVisible}>
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalText}>Are you sure you want to delete this item?</Text>
            <View style={styles.modalButtons}>
              <Pressable style={styles.modalButton} onPress={handleDel}>
                <Text style={styles.modalButtonText}>Yes, Delete</Text>
              </Pressable>
              <Pressable
                style={[styles.modalButton, styles.cancelButton]}
                onPress={() => setModalVisible(false)}
              >
                <Text style={styles.modalButtonText}>Cancel</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

// Styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    backgroundColor: '#fff',
  },
  heading: {
    fontSize: 21,
    fontWeight: 'bold',
    textAlign: 'center',
    letterSpacing: 1,
    color: '#633783',
    marginVertical: 20,
  },
  input: {
    borderWidth: 1,
    borderRadius: 5,
    marginTop: 20,
    padding: 10,
  },
  addtodoButton: {
    borderRadius: 5,
    backgroundColor: '#633783',
    textAlign: 'center',
    padding: 10,
    marginTop: 10,
  },
  addtodotext: {
    textAlign: 'center',
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
  },
  todoItemParent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderRadius: 5,
    padding: 10,
    marginTop: 10,
    backgroundColor: '#f2f2f2',
  },
  actionsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20,
    padding: 5,
  },
  updateTodo: {
    borderRadius: 5,
    backgroundColor: '#f55757',
    textAlign: 'center',
    padding: 10,
    marginTop: 10,
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  modalContent: {
    width: '80%',
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 10,
    alignItems: 'center',
  },
  modalText: {
    fontSize: 16,
    marginBottom: 20,
  },
  modalButtons: {
    flexDirection: 'row',
    gap: 10,
  },
  modalButton: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    backgroundColor: '#f55757',
    borderRadius: 5,
  },
  cancelButton: {
    backgroundColor: '#ccc',
  },
  modalButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});


