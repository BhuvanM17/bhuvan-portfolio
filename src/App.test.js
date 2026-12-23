import { fireEvent, render, screen, within } from "@testing-library/react";
import App from "./App";

test("shows project source links and accurate run modes", () => {
  render(<App />);
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
    /AI.*developer/i,
  );
  for (const [title, repository] of [
    ["AI TaskHub", "ai-taskhub"],
    ["GridQuest", "gridquest-python"],
    ["RetrievalBench", "retrievalbench"],
  ]) {
    const card = screen
      .getByRole("heading", { name: title })
      .closest("article");
    expect(within(card).getByRole("link", { name: /source/i })).toHaveAttribute(
      "href",
      `https://github.com/BhuvanM17/${repository}`,
    );
    expect(
      within(card).queryByRole("link", { name: /live demo/i }),
    ).not.toBeInTheDocument();
  }
  expect(screen.getByText("Desktop game")).toBeInTheDocument();
  expect(screen.getByText("Offline CLI")).toBeInTheDocument();
});

test("filters projects accessibly and can restore the complete collection", () => {
  render(<App />);
  fireEvent.click(screen.getByRole("button", { name: "Python & algorithms" }));
  expect(
    screen.getByRole("button", { name: "Python & algorithms" }),
  ).toHaveAttribute("aria-pressed", "true");
  expect(
    screen.getByRole("heading", { name: "GridQuest" }),
  ).toBeInTheDocument();
  expect(
    screen.queryByRole("heading", { name: "AI TaskHub" }),
  ).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "All projects" }));
  expect(
    screen.getByRole("heading", { name: "AI TaskHub" }),
  ).toBeInTheDocument();
});

test("provides working section navigation and direct contact links", () => {
  render(<App />);
  expect(screen.getByRole("link", { name: "Skip to content" })).toHaveAttribute(
    "href",
    "#main",
  );
  expect(screen.getByRole("link", { name: "Email Bhuvan" })).toHaveAttribute(
    "href",
    "mailto:bhuvanshetty317@gmail.com",
  );
  const nav = screen.getByRole("navigation", { name: "Main navigation" });
  for (const label of ["Projects", "About", "Contact"]) {
    const href = within(nav)
      .getByRole("link", { name: label })
      .getAttribute("href");
    expect(document.querySelector(href)).toBeInTheDocument();
  }
});

test("menu supports navigation and escape dismissal", () => {
  render(<App />);
  fireEvent.click(screen.getByRole("button", { name: "Open menu" }));
  expect(screen.getByRole("dialog", { name: "Site menu" })).toBeInTheDocument();
  fireEvent.keyDown(document, { key: "Escape" });
  expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
});

test("expertise details expand with accessible state", () => {
  render(<App />);
  const trigger = screen.getByRole("button", { name: /Python backends/i });
  expect(trigger).toHaveAttribute("aria-expanded", "false");
  fireEvent.click(trigger);
  expect(trigger).toHaveAttribute("aria-expanded", "true");
  expect(
    screen.getByText(
      /Request validation, authentication, and background processing/i,
    ),
  ).toBeVisible();
});

test("features InterviewGraph and links client work to its live website", () => {
  render(<App />);
  expect(screen.getByRole("link", { name: "View InterviewGraph source" })).toHaveAttribute(
    "href", "https://github.com/BhuvanM17/interviewgraph",
  );
  const weekend = screen.getByRole("heading", { name: "Weekend Payana" }).closest("article");
  expect(within(weekend).getByRole("link", { name: "View Weekend Payana website" })).toHaveAttribute(
    "href", "https://www.weekendpayana.com/",
  );
  expect(within(weekend).queryByRole("link", { name: /source/i })).not.toBeInTheDocument();
  expect(screen.getByText("09 projects")).toBeInTheDocument();
});

test("features Voice AI Playground and links to its live demo", () => {
  render(<App />);
  const recentWork = screen.getByRole("link", { name: /recent work/i });
  expect(recentWork).toHaveTextContent("VOICE AI PLAYGROUND");

  fireEvent.click(screen.getByRole("button", { name: "AI applications" }));
  const card = screen
    .getByRole("heading", { name: "Voice AI Playground" })
    .closest("article");
  expect(
    within(card).getByRole("link", { name: "View Voice AI Playground website" }),
  ).toHaveAttribute("href", "https://voice-ai-playground-omega.vercel.app/");
});

test("web application filter isolates client work and restores AI projects", () => {
  render(<App />);
  fireEvent.click(screen.getByRole("button", { name: "Web applications" }));
  expect(screen.getByRole("heading", { name: "Weekend Payana" })).toBeInTheDocument();
  expect(screen.queryByRole("heading", { name: "InterviewGraph" })).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "AI applications" }));
  expect(screen.getByRole("heading", { name: "InterviewGraph" })).toBeInTheDocument();
  expect(screen.queryByRole("heading", { name: "Weekend Payana" })).not.toBeInTheDocument();
});

