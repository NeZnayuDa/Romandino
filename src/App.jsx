import Navbar from "./Navbar";
import "./App.css";

export default function App() {
  return (
    <>
      <Navbar />

      <section className="hero">
        <div className="hero-left">
          <p className="small">WE ARE ____________</p>
          <h1>
            Modern <span>Furniture</span> <br /> <span>Center</span>
          </h1>
          <p className="desc">
            We help you to create organize your room to be more cozy,
            design by professional interior designer
          </p>
          <button>See Our Product</button>
        </div>

        <div className="hero-right"></div>
      </section>
    </>
  );
}
