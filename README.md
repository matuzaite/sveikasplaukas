# Ligitos Grožio Salonas

React frontend built with [Vite](https://vite.dev/). Tests run on [Vitest](https://vitest.dev/).

The backend API lives in [`backend/`](./backend) and serves on `http://localhost:3006`.

## Available Scripts

In the project directory, you can run:

### `npm start` (or `npm run dev`)

Runs the app in development mode on [http://localhost:3000](http://localhost:3000).
The page reloads automatically when you edit a file.

### `npm test`

Runs the test suite with Vitest in watch mode.
Use `npm test -- --run` for a single, non-watching run.

### `npm run build`

Builds the app for production into the `build` folder. Output is minified and
assets are hashed, ready to deploy.

### `npm run preview`

Serves the production build locally so you can verify it before deploying.

## Running the full app locally

1. Start the backend: `cd backend && npm install && npm start`
2. In another terminal, start the frontend: `npm start`

## Learn More

- [Vite documentation](https://vite.dev/guide/)
- [React documentation](https://react.dev/)
- [Vitest documentation](https://vitest.dev/)
