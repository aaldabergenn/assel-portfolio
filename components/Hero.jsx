import ScatterPlot from "./ScatterPlot";

export default function Hero() {
  return (
    <section className="panel hero">
      <div>
        <h1>Assel Aldabergen</h1>
        <p className="lead">
          I train models and I design the screens people use them on. Computer
          Science student at Astana IT University, graduating in summer 2027.
        </p>
      </div>
      <div className="scene" aria-hidden="true">
        <ScatterPlot />
        <div className="wire">
          <div className="sk"></div>
          <div className="sk s"></div>
          <div className="sk"></div>
          <span className="btn">Get dose</span>
        </div>
      </div>
    </section>
  );
}
