import { render, screen } from "@testing-library/react";
import App from "./App";
import "./i18n";

test("renders the shop navigation", () => {
  render(<App />);
  // Default language is Lithuanian; the Shop nav link should be present.
  expect(screen.getAllByText(/Parduotuvė/i).length).toBeGreaterThan(0);
});
