function About() {
  return (
    <div className="page">
      <h1>About This App</h1>
      <p>
        This is a multi-page weather app that I built for my Network and System
        Administration class. It shows the live weather for a city that you pick.
      </p>

      <h2>Build Stack</h2>
      <ul>
        <li>React for the user interface</li>
        <li>Vite to run and build the project</li>
        <li>React Router for moving between pages</li>
        <li>Open-Meteo API for the weather data</li>
        <li>Local Storage to save the temperature unit</li>
      </ul>
    </div>
  )
}

export default About
