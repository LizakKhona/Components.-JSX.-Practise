import { FaBell } from "react-icons/fa";
import { FaCookieBite } from "react-icons/fa";
// import { FaAward } from "react-icons/fa6";
import { IoPeople } from "react-icons/io5";
import PropTypes from "prop-types";
import Difficulty from "../Difficulty/Difficulty";
import { RecipeInfoElem } from "./RecipeInfo.styled";



export default function RecipeInfo({ recipe }) {
  // console.log(props);
  const { image, name, time, calories, difficulty, servings} = recipe;

  return (
    <RecipeInfoElem style={difficulty === 2 ? {backgroundColor: "orange"} : {backgroundColor: "wheat"}}>
      <img src={image} alt={name} width="250" />
      <h2 style={{maxWidth: 250}}>{name}</h2>
      <p>
        <FaBell color={"blue"} /> Time: {time}
      </p>
      <p>
        <FaCookieBite color={"yellow"} /> Calories: {calories}
      </p>
      {/* <p>
        <FaAward color={"red"} size={17} /> Difficulty: {difficulty}
      </p> */}
      <Difficulty value={difficulty}/>
      <p>
        <IoPeople color={"green"} /> Servings: {servings}
      </p>
    </RecipeInfoElem>
  );
}

RecipeInfo.PropTypes = {
  image: PropTypes.string,
  name: PropTypes.string,
  time: PropTypes.string,
  calories: PropTypes.number,
  difficulty: PropTypes.number,
  servings: PropTypes.number
};
