# WTWR (What to Wear?)

## About the project

WTWR is a small weather-based clothing picker. It asks a weather API for the current conditions, then recommends clothing from a list based on the temperature.

![Sprint 11 home page displaying Celsius](screenshots/sprint-11-home-full.jpg)

_Home page: current weather, Celsius temperature, and weather-appropriate clothing._

More screenshots are [below](#sprint-11-screenshots).

## Features

- Current temperature and location from the OpenWeather API
- Clothing cards filtered by weather (hot, warm, or cold)
- Weather bar backgrounds that change with the sky condition and time of day
- Preview modal for each clothing item
- Add garments with a controlled form and custom useForm hook
- Fahrenheit/Celsius temperature toggle through React Context
- Profile page with all garments (React Router v6)
- Delete garments through a confirmation dialog
- Mock REST API with persistent GET, POST and DELETE requests using json-server
- Responsive layout for desktop, tablet, and phone, with a menu on smaller screens

## Technologies and techniques

- React (functional components and hooks: `useState`, `useEffect`, `useCallback`)
- Vite for development and builds
- React Router v6 for page navigation
- json-server v0.17.4 for a local mock REST API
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

3. Start the mock API in a separate terminal:

   ```bash
   npm run server
   ```

   The API is available at http://localhost:3001/items. It reads and updates the included `db.json`.

4. In the first terminal, start the dev server, which opens at http://localhost:3000:

   ```bash
   npm run dev
   ```

Open the profile page at http://localhost:3000/profile and click the logo to return home. Keep both servers running while using the app. The mock server is for local development only, so the existing Sprint 10 GitHub Pages deployment has not been updated.

## Links

- [Sprint 10 live deployment](https://dylan-tex.github.io/se_project_react/)
- [Sprint 11 Figma design](https://www.figma.com/design/dQLJwEKasIdspciJAJrCaf/Sprint-11_-WTWR?node-id=311-433)

## Sprint 11 project pitch video

[Watch the Sprint 11 project pitch video on Google Drive](https://drive.google.com/file/d/1LRANseHEO2IVnyzI6AJole14UOA9Gsu0/view?usp=sharing)

## Sprint 11 screenshots

### Profile page

![Profile with all clothing items](screenshots/sprint-11-profile-full.jpg)

_Profile page: all garments and the add-new option._

### Add garment form

![Add garment modal](screenshots/sprint-11-add-garment-full.jpg)

_Add garment form: controlled inputs for name, image URL, and weather type._

## Checks

- `npm run lint` — ESLint checks
- `npm run build` — production build
- Local browser checks: weather filtering, temperature toggle, profile navigation, garment creation and deletion with persistence, confirmation cancellation, and responsive layout.

## Sprint 10 demo video

[Watch the code walkthrough on YouTube](https://youtu.be/Kh5zjMYJSjo). It covers the Figma design, the component structure, the weather API and filtering, both modals, the responsive layout, and deployment.

## Sprint 10 screenshots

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
