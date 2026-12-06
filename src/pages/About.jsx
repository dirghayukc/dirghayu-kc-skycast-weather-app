const technologies = [
  ["React", "Builds the interface using reusable components and state."],
  ["React Router", "Enables navigation between pages without full-page reloads."],
  ["Open-Meteo API", "Supplies current weather data for the selected city."],
  ["Local Storage", "Remembers the preferred temperature unit in this browser."],
  ["Vite", "Runs the development server and creates the production build."]
];

export default function About() {
  return (
    <div className="page-container narrow-page">
      <section className="page-heading">
        <p className="eyebrow">ABOUT SKYCAST</p>
        <h1>Weather information, <span>made simple.</span></h1>
        <p>
          SkyCast is a learning project that demonstrates how a React application
          can combine client-side routing, external data, and browser storage.
        </p>
      </section>

      <section className="content-panel">
        <h2>What the application does</h2>
        <p>
          Users can choose from six international cities and view current
          temperature, relative humidity, and a plain-language weather
          description. The temperature can be displayed in Celsius or
          Fahrenheit, and the preference is remembered on this device.
        </p>
      </section>

      <section className="content-panel">
        <h2>Technology stack</h2>
        <div className="technology-list">
          {technologies.map(([name, description]) => (
            <article className="technology-item" key={name}>
              <h3>{name}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}