import axios from "axios";
import { useEffect, useState } from "react";
import { createContext } from "react";

export const AppContext = createContext();

const AppContextProvider = (props) => {
  const [token, setToken] = useState(
    localStorage.getItem("token") ? localStorage.getItem("token") : false
  );
  const [todo, setTodo] = useState([]);
  const [text, setText] = useState("");

  const backendUrl = import.meta.env.VITE_BACKEND_URL;

  const getTodo = async () => {
    try {
      const { data } = await axios.get(`${backendUrl}/api/user/getAllTodo`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      console.log(data.allTodo);

      if (data.success) {
        setTodo(data.allTodo);
      }
    } catch (error) {
      console.error("Error fetching todo data:", error);
    }
  };

  const deleteTodo = async (id) => {
    try {
      const { data } = await axios.delete(
        backendUrl + `/api/user/delete-todo/${id}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      if (data.success) {
        setTodo(todo.filter((t) => t._id !== id));
      }
    } catch (error) {
      console.error("Error deleting todo:", error);
    }
  };

  const addTodo = async (e) => {
    e.preventDefault();

    if (!text.trim()) return; // prevent empty todo
    try {
      const { data } = await axios.post(
        backendUrl + "/api/user/add-Todo",
        {
          title: text,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      if (data.success) {
        setTodo((prev) => [...prev, data.todo]);
        setText("");
      }
    } catch (error) {
      console.error("Error adding todo:", error);
    }
  };

  const changeStatus = async (id, currentStatus) => {
    try {
      const { data } = await axios.patch(
        backendUrl + `/api/user/change-status/${id}`,
        {
          completed: !currentStatus,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      if (data.todo) {
        setTodo(
          todo.map((t) =>
            t._id === id ? { ...t, completed: !currentStatus } : t
          )
        );
      }
    } catch (error) {
      console.error("Error status todo:", error);
    }
  };

  const updateTodo = async (id, text) => {
    try {
      const { data } = await axios.put(
        backendUrl + `/api/user/updateTodo/${id}`,
        {
          title: text,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      if (data.success) {
        setTodo((prev) => prev.map((t) => (t._id === id ? data.todoData : t)));
      }
    } catch (error) {
      console.error("Error updating todo:", error);
    }
  };

  useEffect(() => {
    if (token) {
      getTodo();
    }
  }, [token]);

  const value = {
    token,
    setToken,
    backendUrl,
    getTodo,
    todo,
    setTodo,
    deleteTodo,
    addTodo,
    changeStatus,
    updateTodo,
    setText,
    text,
  };

  return (
    <AppContext.Provider value={value}>{props.children}</AppContext.Provider>
  );
};

export default AppContextProvider;
