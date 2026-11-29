import { FaAward } from "react-icons/fa6";

const Difficulty = ({ value }) => {
  return (
    <p>
      <FaAward color={"red"} size={17} /> Difficulty: {value}
    </p>
  );
};

export default Difficulty;
