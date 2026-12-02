import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";

import Hero from "../landing_page/home/Hero";

// Test suite
describe("Hero Component", () => {
  test("renders Hero component", () => {
    render(<Hero />);

    // Check whether the component renders
    expect(screen.getByRole("img")).toBeInTheDocument();
  });
});


describe("renders signup button", () => {
  test("renders Hero component", () => {
    render(<Hero />);

    const signupButton = screen.getByRole("button", {
      name: /signup now/i
    });

    expect(signupButton).toBeInTheDocument();
    expect(signupButton).toHaveClass("btn-primary");
  });
});