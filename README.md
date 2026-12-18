# WTWR (What to Wear?)

## About the project

WTWR is a small weather-based clothing picker. It asks a weather API for the current conditions, then recommends clothing from a list based on the temperature.

![Phone home view](screenshots/phone-home.png)

_Phone home view: the weather bar and clothing cards in two columns._

More screenshots are [below](#screenshots).

## Features

- Current temperature and location from the OpenWeather API
- Clothing cards filtered by weather (hot, warm, or cold)
- Weather bar backgrounds that change with the sky condition and time of day
- Preview modal for each clothing item
- Add a new garment through a form
- Responsive layout for desktop, tablet, and phone, with a menu on smaller screens

## Technologies and techniques

- React (functional components and hooks: `useState`, `useEffect`, `useCallback`)
- Vite for development and builds
- OpenWeather API for current weather, with fetch and filter helpers in `src/utils`
- Plain CSS with BEM-style class names, one stylesheet per component
- Self-hosted Cabinet Grotesk font and `normalize.css` in `src/vendor`
- Prettier and ESLint for code style
- GitHub Pages deployment with `gh-pages`

## Running locally

1. Clone the repo and install dependencies:

   ```bash
   npm install
   ```

2. Create a `.env` file in the project root with your OpenWeather API key:

   ```
   VITE_OPENWEATHER_API_KEY=your_key_here
   ```

3. Start the dev server, which opens at http://localhost:3000:

   ```bash
   npm run dev
   ```

## Links

- [Live site](https://dylan-tex.github.io/se_project_react/)
- [Figma design](https://www.figma.com/file/F03bTb81Pw8IDPj5Y9rc5i/Sprint-10-%7C-WTWR)

## Demo video

[Watch the code walkthrough on YouTube](https://youtu.be/Kh5zjMYJSjo). It covers the Figma design, the component structure, the weather API and filtering, both modals, the responsive layout, and deployment.

## Screenshots

### Desktop

![Desktop view of WTWR](screenshots/desktop.png)

_Desktop view: four clothing cards per row, with the weather bar across the top._

### Phone

![Phone menu open](screenshots/phone-menu.png)

_Phone menu open: the "+ Add clothes" option and the user profile._

![Phone add garment form](screenshots/phone-add-garment.png)

_Phone add garment form: a bottom sheet with name, image link, and weather type fields._

![Phone item preview](screenshots/phone-preview.png)

_Phone item preview: a clothing item opened in a bottom sheet with its weather type._
