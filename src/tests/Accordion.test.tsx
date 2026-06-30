import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import Accordion from "../components/ui/Accordion";

// Mock the accessibility hook
jest.mock("../components/layout/AccessibilityProvider", () => ({
  useAccessibility: () => ({
    reducedMotion: false,
  }),
}));

// Mock the api response
jest.mock("../services/api", () => ({
  getAccordionContent: jest.fn().mockResolvedValue([
    {
      platform: "Twitch",
      icon: "twitch",
      items: [{ id: "t1", title: "Elden Ring Live", date: "22/06", url: "/live" }],
    },
    {
      platform: "YouTube",
      icon: "youtube",
      items: [{ id: "y1", title: "VS Code Tutorial", date: "20/06", url: "/video" }],
    },
  ]),
}));

describe("Accordion Component", () => {
  it("renders accordion headers", async () => {
    render(<Accordion />);
    
    // Since getAccordionContent is asynchronous, wait for it
    const twitchHeader = await screen.findByText("Twitch");
    const youtubeHeader = await screen.findByText("YouTube");

    expect(twitchHeader).toBeInTheDocument();
    expect(youtubeHeader).toBeInTheDocument();
  });

  it("toggles panel visibility on click", async () => {
    render(<Accordion />);
    
    const triggerButton = await screen.findByRole("button", { name: /Twitch/i });
    const panel = screen.getByRole("region", { name: /Twitch/i });

    // Twitch starts open by default (openIndex is 0)
    expect(triggerButton).toHaveAttribute("aria-expanded", "true");
    expect(panel).toBeVisible();

    // Click to collapse
    fireEvent.click(triggerButton);
    expect(triggerButton).toHaveAttribute("aria-expanded", "false");

    // Click again to expand
    fireEvent.click(triggerButton);
    expect(triggerButton).toHaveAttribute("aria-expanded", "true");
  });

  it("navigates headers using arrow keys", async () => {
    render(<Accordion />);
    
    const twitchButton = await screen.findByRole("button", { name: /Twitch/i });
    const youtubeButton = await screen.findByRole("button", { name: /YouTube/i });

    // Focus first button
    twitchButton.focus();
    expect(document.activeElement).toBe(twitchButton);

    // Press ArrowDown to navigate to YouTube header
    fireEvent.keyDown(twitchButton, { key: "ArrowDown" });
    expect(document.activeElement).toBe(youtubeButton);

    // Press ArrowUp to navigate back to Twitch header
    fireEvent.keyDown(youtubeButton, { key: "ArrowUp" });
    expect(document.activeElement).toBe(twitchButton);
  });
});
