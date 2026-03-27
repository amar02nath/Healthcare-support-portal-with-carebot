import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders portal title", () => {
  render(<App />);
  expect(
    screen.getByText(/mini healthcare support portal/i)
  ).toBeInTheDocument();
});
