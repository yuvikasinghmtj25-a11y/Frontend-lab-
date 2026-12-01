import ProductCard from './ProductCard'

function App() {
  return (
    <>
      <h1>Our Products</h1>
      <div className="products">
        <ProductCard
          image="./earphones.jpg"
          title="Earphones"
          description="High-quality wired earphones with clear sound."
        />
        <ProductCard
          image="./speakers.jpg"
          title="Speakers"
          description="Stylish speakers with dolby audio."
        />
        <ProductCard
          image="./glasses.jpg"
          title="Glasses"
          description="Classy and elegant face framing glasses."
        />
      </div>
    </>
  )
}

export default App