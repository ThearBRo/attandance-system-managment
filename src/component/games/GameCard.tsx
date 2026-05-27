import { useSelector } from "react-redux";
import type { RootState } from "../../app/store";

const GameCard = () => {
  const { games } = useSelector((state: RootState) => state.games);

  return <div>{games.length}</div>;
};

export default GameCard;
