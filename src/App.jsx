import './App.css'
import { GlobalStyle } from './components/GlobalStyle'
import RecipeList from "./components/RecipeList/RecipeList"
import recipes from "./recipes.json"

function App() {
  return (
    <>
      <RecipeList recipes={recipes} />
      <GlobalStyle/>
    </>
  )
}

export default App
