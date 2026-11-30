import styled from "styled-components";

export const RecipeInfoElem = styled.div`
  display: flex;
  flex-direction: column;
  row-gap: 8px;
  justify-content: center;
  align-items: center;
  font-size: 20px;
  padding: 10px;
  border-radius: 8px;
  background-color: ${props => props.difficulty === 2 ? "orange" : "wheat"};
`;