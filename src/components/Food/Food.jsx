import { styled, createGlobalStyle } from "styled-components";

export const GlobalStyles = createGlobalStyle`
  div {
    display: flex;
    flex-direction: row;
    justify-content: center;
    align-items: center;
  }
`;

const FoodContainer = styled.div`
  display: flex;
  flex-direction: column;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  margin: 0;
  padding: 20px;
`;

const FoodImage = styled.img`
  width: 300px;
  height: 300px;
  border-radius: 15px;
  object-fit: cover;
`;

const Title = styled.h3`
  font-size: 20px;
  margin: 15px 0 0 0;
  padding: 0;
`;

const InfoList = styled.ul`
  display: flex;
  flex-direction: row;
  gap: 20px;
  justify-content: center;
  align-items: center;
  list-style: none;
  padding: 0;
  margin: 0;
`;

const Difficulty = styled.ul`
  display: flex;
  flex-direction: row;
  gap: 10px;
  list-style: none;
  padding: 0;
  margin: 0;
`;

const DifficultyItem = styled.li`
  display: flex;
  justify-content: center;
  aligh-items: center;
  background-color: ${(props) =>
    props.active ? "rgb(255, 90, 90)" : "transparent"};
  color: ${(props) => (props.active ? "white" : "black")};
  width: 80px;
  text-align: center;
  border-radius: 5px;
`;

const Price = styled.ul`
  list-style: none;
  display: flex;
  justify-content: center;
  aligh-items: center;
  margin: 0;
  padding: 0;
`;

const PriceItem = styled.li`
  font-size: 20px;
  font-weight: 500;
  font-family: "Montserrat", sans-serif;
`;

const BuyButton = styled.button`
  background: white;
  width: 120px;
  height: 40px;
  color: rgba(0, 0, 0, 0.8);
  border: 1px solid rgba(0, 0, 0, 0.5);
  border-radius: 10px;
  font-size: 20px;
  font-weight: 500;
  font-family: "Montserrat", sans-serif;
  
  &:hover {
      background: ${(props) => props.hard ? 'rgb(255, 90, 90)' : 'rgb(90, 255, 90)'};
  }
`;

export const FoodItem = ({ ...props }) => {
  return (
    <FoodContainer>
      <FoodImage src={props.src} className="icon" alt={props.name} />
      <Title>{props.name}</Title>
      <InfoList>
        <li>
          <p>{props.time} min</p>
        </li>
        <li>
          <p>{props.servings} servings</p>
        </li>
        <li>
          <p>{props.calories} calories</p>
        </li>
      </InfoList>
      <Difficulty>
        <DifficultyItem active={props.difficulty === 0}>
          <p>Easy</p>
        </DifficultyItem>
        <DifficultyItem active={props.difficulty === 1}>
          <p>Medium</p>
        </DifficultyItem>
        <DifficultyItem active={props.difficulty === 3}>
          <p>Hard</p>
        </DifficultyItem>
      </Difficulty>
      <Price>
        <PriceItem>
          <p>{props.price} UAH</p>
        </PriceItem>
      </Price>
      <BuyButton hard={props.difficulty === 3}>Buy</BuyButton>
    </FoodContainer>
  );
};
