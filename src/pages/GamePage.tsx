import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import type { RootState, AppDispatch } from "../app/store";

import Loading from "./Loading";
import GameCard from "../component/games/GameCard";
import {
  addGame,
  editGame,
  fetchGames,
  removeGame,
} from "../features/games/gameThunk";

const GamePage = () => {
  const dispatch = useDispatch<AppDispatch>();

  const { games, loading } = useSelector((state: RootState) => state.games);

  const [title, setTitle] = useState<string>("");
  const [description, setDescription] = useState<string>("");
  const [price, setPrice] = useState<number>(0);
  const [stock, setStock] = useState<number>(0);
  const [category, setCategory] = useState<string>("");

  useEffect(() => {
    dispatch(fetchGames());
  }, []);

  const handleCreate = async () => {
    if (!title || !description || !price || !stock || !category) {
      console.log("Error no input data");
      return;
    }

    await dispatch(
      addGame({
        title,
        description,
        price,
        stock,
        category,
      }),
    );
    dispatch(fetchGames());
  };

  const handleUpdate = async (editId: number) => {
    await dispatch(
      editGame({
        id: editId,
        game: {
          title,
          description,
          price,
          stock,
          category,
        },
      }),
    );
  };

  const handleDelete = async (id: number) => {
    await dispatch(removeGame(id));
  };
  return (
    <div>
      <h1>Game Page</h1>

      <p>Total Game:</p>
      <GameCard />

      <input
        placeholder="title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <br />

      <textarea
        placeholder="description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <br />

      <input
        placeholder="price"
        value={price}
        onChange={(e) => setPrice(Number(e.target.value))}
      />
      <br />

      <input
        placeholder="stock"
        value={stock}
        onChange={(e) => setStock(Number(e.target.value))}
      />
      <br />

      <input
        placeholder="category"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      />

      <br />

      <button onClick={handleCreate}>Add Game</button>
      {loading && <Loading />}
      {games.map((game) => (
        <div key={game.id}>
          {game.title}

          <button onClick={() => handleUpdate(game.id)}>Update</button>
          <button onClick={() => handleDelete(game.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
};

export default GamePage;
