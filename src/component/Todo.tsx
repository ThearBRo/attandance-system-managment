import { useState, useEffect } from "react";
import { supabase } from "../lib/supabase";
import type { Todo } from "../types/todo";

const UserTodo = () => {
  // This is the todo list application
  const [todos, setTodos] = useState<Todo[]>([]);

  const [task, setTask] = useState<string>("");
  const [description, setDescription] = useState<string>("");

  const [checkbox, setCheckbox] = useState(false);

  const [editingId, setEditingId] = useState<number | null>(null);

  const fetchTodo = async () => {
    const { data, error } = await supabase
      .from("todos")
      .select("*")
      .order("id", { ascending: false });

    if (error) {
      console.log(error);
      return;
    }

    setTodos(data);
    console.log("successfully fetch data");

    console.log(data);
  };

  const createTodo = async () => {
    const { error } = await supabase.from("todos").insert({
      task,
      description,
    });

    if (error) {
      console.log(error);
      return;
    }

    setTask("");
    setDescription("");
    fetchTodo();
  };

  const updateTodo = async () => {
    const { error } = await supabase
      .from("todos")
      .update({
        task,
        description,
      })
      .eq("id", editingId);

    if (error) {
      console.log(error);
      return;
    }

    setTask("");
    setEditingId(null);
    setDescription("");
    fetchTodo();
  };

  const updateTodoCheckBox = async (id: number) => {
    const { error } = await supabase
      .from("todos")
      .update({ checkbox: !checkbox })
      .eq("id", id);

    if (error) {
      console.log(error);
      return;
    }
    setCheckbox(!checkbox);
    fetchTodo();
  };

  const startEditing = async (todo: Todo) => {
    setEditingId(todo.id);
    setTask(todo.task);
    setDescription(todo.description);
  };

  const deleteTodo = async (id: number) => {
    const { error } = await supabase.from("todos").delete().eq("id", id);

    if (error) {
      console.log(error);
      return;
    }
    fetchTodo();
  };

  useEffect(() => {
    fetchTodo();
  }, []);

  return (
    <div>
      <h1>Todo List</h1>

      <input
        placeholder="Add task"
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />

      <input
        placeholder="add description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      {editingId ? (
        <button onClick={updateTodo}>Update</button>
      ) : (
        <button onClick={createTodo}>Add Todo</button>
      )}

      <h1>here are the list you should do today</h1>

      {todos.map((todo) => (
        <div
          key={todo.id}
          style={{
            color: todo.checkbox == false ? "red" : "green",
            border: "1px solid gray",
            padding: 10,
            marginBottom: 10,
          }}
        >
          <h1>{todo.task}</h1>
          <p>{todo.description}</p>
          <p>{todo.created_at}</p>

          <button onClick={() => updateTodoCheckBox(todo.id)}>
            Finish task
          </button>

          <button onClick={() => startEditing(todo)}>Update</button>
          <button onClick={() => deleteTodo(todo.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
};

export default UserTodo;
