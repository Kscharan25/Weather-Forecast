<h1>Weather Forecast Web Application</h1>

<p>
This project is a modern and responsive weather forecasting web application that allows users to search for any city 
and view current weather details along with a 5-day forecast. It is built using the OpenWeather API, focusing on a 
clean interface, smooth interactions, and a user-friendly experience.
</p>

<h2>Tech Stack</h2>
<ul>
  <li><img src="./images/icons/html.png" width="20"> HTML5 – Structure and semantic layout</li>
  <li><img src="./images/icons/css.png" width="20"> CSS3 – Styling, responsiveness, animations</li>
  <li><img src="./images/icons/js.png" width="20"> JavaScript – Interactivity, DOM updates, form validation</li>
  <li><img src="./images/icons/git.png" width="20"> Git & GitHub – Version control and project hosting</li>
</ul>

<h2>Live Preview</h2>
<ul>
  <li>Live Website: <a href="https://kscharan25.github.io/Weather-Forecast/" target="_blank">Live Preview</a></li>
  <li>GitHub Repository: <a href="https://github.com/Kscharan25/Weather-Forecast" target="_blank">Weather Forecast Repo</a></li>
</ul>

<h2>Features</h2>
<ul>
  <li>Search weather by city name with real-time API data</li>
  <li>Displays current temperature, humidity, wind speed, and weather condition</li>
  <li>5-day forecast section with daily temperature and weather icons</li>
  <li>Unit toggle between Celsius and Fahrenheit</li>
  <li>Dark/light theme toggle for better viewing comfort</li>
  <li>Search history stored in localStorage with autocomplete suggestions</li>
  <li>Loading spinner and error handling for invalid city names</li>
  <li>Fully responsive layout optimized for desktop and mobile devices</li>
</ul>

<h2>API Used</h2>
<ul>
  <li>
    <strong>OpenWeatherMap API</strong><br>
    Endpoint for current weather data: <code>https://api.openweathermap.org/data/2.5/weather</code><br>
    Endpoint for 5-day forecast: <code>https://api.openweathermap.org/data/2.5/forecast</code><br>
    Documentation: <a href="https://openweathermap.org/api" target="_blank">https://openweathermap.org/api</a>
  </li>
</ul>

<h2>Project Structure</h2>
<ul>
  <li><strong>index.html</strong> – Main layout and structure of the application</li>
  <li><strong>style.css</strong> – Styling, layout, responsive rules, animations</li>
  <li><strong>script.js</strong> – Fetching API data, updating UI, search history, theme and unit toggles</li>
  <li><strong>/images</strong> – Weather icons and UI assets</li>
  <li><strong>/images/icons</strong> – Tech stack icons (HTML, CSS, JavaScript, Git)</li>
</ul>

<h2>Getting Started</h2>
<ol>
  <li>Clone the repository:
    <pre><code>git clone https://github.com/Kscharan25/Weather-Forecast</code></pre>
  </li>
  <li>Open the project folder in your code editor.</li>
  <li>Obtain a free API key from OpenWeather:
    <a href="https://home.openweathermap.org/users/sign_up" target="_blank">
      https://home.openweathermap.org/users/sign_up
    </a>
  </li>
  <li>In <code>script.js</code>, replace the existing API key value with your own:
    <pre><code>const apiKey = "28af84ab326b0902864970875564e7dc";</code></pre>
  </li>
  <li>Open <code>index.html</code> in any modern browser to run the application.</li>
</ol>

<h2>Future Improvements</h2>
<ul>
  <li>Rebuild the UI using React for a component-based architecture and better state management</li>
  <li>Add geolocation support to automatically detect and show the user's local weather</li>
  <li>Introduce hourly forecast charts using a library such as Chart.js</li>
  <li>Implement a backend proxy (Node.js/Express) to securely manage the API key</li>
  <li>Add user preferences for default city, units, and theme stored in a database</li>
  <li>Convert the application into a Progressive Web App (PWA) with offline support</li>
</ul>

<h2>Contact</h2>
<p>
For any questions, feedback, or collaboration opportunities, feel free to reach out:<br>
<strong>Email:</strong> <a href="mailto:charanks231@gmail.com">charanks231@gmail.com</a><br>
<strong>GitHub:</strong> <a href="https://github.com/Kscharan25" target="_blank">github.com/Kscharan25</a>
</p>
