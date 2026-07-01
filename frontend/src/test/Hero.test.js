import React from "react";
import {render, screen} from "@testing-library/react";
import "@testing-library/jest-dom/extend-expect";
import Hero from "../landing_page/home/Hero";
describe("Hero component", () => {
    test("renders the Hero Image", () => {
        render(<Hero />);
        const heroImage = screen.getByAltText("Investment platform dashboard");
        expect(heroImage).toBeInTheDocument();
        expect(heroImage).toHaveAttribute("src", "media/homeHero.png");
    });
});