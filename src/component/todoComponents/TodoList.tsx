import { useSelector } from "react-redux";
import type { RootState } from "../../app/store";

const TodoList = () => {
  const { todos } = useSelector((state: RootState) => state.todos);
  return (
    <div>
      {todos.map((todo) => (
        <div key={todo.id}>{todo.task}</div>
      ))}
    </div>
  );
};

export default TodoList;
