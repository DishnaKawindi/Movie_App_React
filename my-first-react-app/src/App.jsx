import { useEffect, useState } from "react"

const Card = ({ title }) => {
  // variable name and then the function. within () is the initial state/default
  // but if the page is refreshed, it will go back to default
  const [hasLiked, setHasLiked] = useState(false);
  const [count, setCount] = useState(0);

  // function is 'effect'. then define what you want to do
  // in development state, useEffect runs twice in StrictMode. Remove the StrictMode <> from main if needed
  useEffect(() => {
    console.log(`${title} has been liked: ${hasLiked}`)
  }, [hasLiked]);
  // Deps - hasLiked -- dependencies. useEffect will only run when the deps is changed

  return (
    <div className="card" onClick={() => setCount(count + 1)}>
      <h2>{title} <br/> {count ? count : null}</h2>

      <button onClick={() => setHasLiked(!hasLiked)}>
        {hasLiked ? 'Liked' : 'Like'}
      </button>
    </div>
  )
}

const App = () => {
  
  return (
    <div className="card-container">
      {/* Passing title as props to Card component */}
      <Card title="Star Wars"/>
      <Card title="Avatar"/>
      <Card title="The Lion King"/>
    </div>
  )
}

export default App
