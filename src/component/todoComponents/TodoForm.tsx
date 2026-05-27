import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { fetchTodos } from "../../features/todos/todoThunk";
import type { AppDispatch } from "../../app/store";

const TodoForm = () => {
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    dispatch(fetchTodos());
  }, []);

  return <div>TodoForm</div>;
};

export default TodoForm;
