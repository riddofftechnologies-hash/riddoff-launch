import { type ReactElement } from "react";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { Academy } from "../site/Academy";
import { Projects } from "../site/Portfolio";
import { ModulePage, Product, Products } from "../site/Products";
import { pageAt, pages } from "../site/routes";
import { ServicesList } from "../site/shared";

function show(view: ReactElement) {
  return render(
    <MemoryRouter
      future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
    >
      {view}
    </MemoryRouter>,
  );
}

describe("Portfolio navigation", () => {
  it("resolves original product and training links while keeping hiring separate", () => {
    expect(pageAt("/rabos").path).toBe("/products/riddoff-erp");
    expect(pageAt("/control/").path).toBe("/products/riddoff-control");
    expect(pageAt("/careers").path).toBe("/academy");
    expect(pageAt("/company/careers").id).toBe("jobs");
    expect(pageAt("/courses/unknown-course").id).toBe("missing");
    expect(new Set(pages.map((page) => page.path)).size).toBe(pages.length);
    expect(new Set(pages.map((page) => page.id)).size).toBe(pages.length);
  });

  it("presents each current product once and keeps comparison tools out of the catalogue", () => {
    const { container } = show(<Products />);
    const headings = screen.getAllByRole("heading", { level: 2 });
    expect(headings.map((h) => h.textContent)).toEqual([
      "RABOS",
      "ICE",
      "Riddoff Control",
      "MVBYOND",
    ]);
    expect(headings.map((h) => h.closest("a")?.getAttribute("href"))).toEqual([
      "/products/riddoff-erp",
      "/products/ice",
      "/products/riddoff-control",
      "/products/mvbyond",
    ]);
    expect(screen.queryByRole("toolbar")).not.toBeInTheDocument();
    expect(container.querySelector("iframe, [data-mode]")).toBeNull();
  });

  it("uses the complete ICE wordmark once without a second text label", () => {
    const { container } = show(<Product id="ice" />);
    const badge = container.querySelector(".lock.ice")!;
    expect(badge.textContent).toBe("");
    expect(badge.querySelector("img")).toHaveAttribute("alt", "ICE");
    expect(badge.querySelector("img")).toHaveAttribute("src", "/brand/ice.svg");
  });

  it("lists only the four portfolio projects in Work and the site directory", () => {
    show(<Projects />);
    const grid = within(
      screen.getByRole("region", { name: "Project studies" }),
    );
    const paths = ["/work/chaiqr", "/work/etrp", "/work/4u", "/work/tower"];
    expect(
      grid.getAllByRole("link").map((link) => link.getAttribute("href")),
    ).toEqual(paths);
    expect(
      pages.filter((p) => p.group === "Projects").map((p) => p.path),
    ).toEqual(paths);
  });

  it("offers one matching destination for each service, including software implementation", () => {
    show(<ServicesList />);
    const destinations = [
      ["AI & automation", "/services/automation"],
      ["Web & mobile development", "/services/software"],
      ["Business software implementation", "/services/implementation"],
      ["Data & analytics", "/services/data"],
      ["3D websites & experiences", "/services/spatial"],
      ["Cloud & integrations", "/services/cloud"],
    ];
    for (const [name, path] of destinations) {
      const summary = screen.getByText(name, { selector: "summary" });
      const details = summary.closest("details")!;
      if (!details.open) fireEvent.click(summary);
      expect(
        within(details).getByRole("link", { name: "View service" }),
      ).toHaveAttribute("href", path);
      expect(pageAt(path).name).toBe(name);
    }
  });
});

describe("Product journeys", () => {
  it("advances the RABOS order, restarts it and lets visitors choose a stage directly", () => {
    show(<Product id="rabos" />);
    const stages = within(
      screen.getByRole("group", { name: "Example stages" }),
    );
    expect(
      stages.getByRole("button", { name: /^Quote/, pressed: true }),
    ).toBeInTheDocument();
    expect(screen.getByText("₹90,000")).toBeVisible();
    fireEvent.click(screen.getByRole("button", { name: "Next stage" }));
    expect(screen.getByText("4 to build")).toBeVisible();
    fireEvent.click(screen.getByRole("button", { name: "Next stage" }));
    expect(screen.getByText("Friday")).toBeVisible();
    fireEvent.click(screen.getByRole("button", { name: "Start again" }));
    expect(screen.getByText("₹90,000")).toBeVisible();
    fireEvent.click(stages.getByRole("button", { name: /^Dispatch/ }));
    expect(screen.getByText("Friday")).toBeVisible();
  });

  it("links all RABOS chapters and modules and separates customer login from demo requests", () => {
    show(<Product id="rabos" />);
    const chapters = within(
      screen.getByRole("navigation", { name: "RABOS chapters" }),
    );
    for (const link of chapters.getAllByRole<HTMLAnchorElement>("link")) {
      expect(document.getElementById(link.hash.slice(1))).toBeInTheDocument();
    }
    const modules = within(
      screen.getByRole("region", { name: /Follow the order/i }),
    );
    const links = modules.getAllByRole<HTMLAnchorElement>("link");
    expect(links).toHaveLength(11);
    for (const link of links)
      expect(pageAt(link.pathname).group).toBe("RABOS modules");
    expect(
      modules.getByRole("link", { name: /^Fleet Concept/ }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Customer login" }),
    ).toHaveAttribute("href", "https://erp.riddoff.com");
    expect(
      screen.getByRole("link", { name: "Request a demo" }),
    ).toHaveAttribute("href", "/contact?for=rabos");
  });

  it("enlarges the chosen interface and returns focus to the same button on close", () => {
    // jsdom 20 provides the dialog element without the native open and close methods.
    const prototype = HTMLDialogElement.prototype;
    const needsDialog = !prototype.showModal;
    if (needsDialog) {
      prototype.showModal = function () {
        this.open = true;
      };
      prototype.close = function () {
        this.open = false;
      };
    }
    const { unmount } = show(<Product id="rabos" />);
    try {
      const options = within(
        screen.getByRole("group", { name: "Choose a RABOS screen" }),
      );
      expect(options.getAllByRole("button")).toHaveLength(6);
      const option = options.getByRole("button", { name: "Production orders" });
      fireEvent.click(option);
      expect(option).toHaveAttribute("aria-pressed", "true");
      const trigger = screen.getByRole("button", {
        name: "Enlarge Production orders",
      });
      trigger.focus();
      fireEvent.click(trigger);
      const dialog = within(
        screen.getByRole("dialog", { name: /Production orders/ }),
      );
      expect(dialog.getByRole("img")).toHaveAttribute(
        "src",
        "/product-visuals/manufacturing-production-orders.png",
      );
      const close = dialog.getByRole("button", { name: "Close" });
      close.focus();
      fireEvent.click(close);
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
      expect(trigger).toHaveFocus();
    } finally {
      unmount();
      if (needsDialog) {
        Reflect.deleteProperty(prototype, "showModal");
        Reflect.deleteProperty(prototype, "close");
      }
    }
  });

  it("routes a concept enquiry to the selected RABOS module", () => {
    show(<ModulePage id="fleet" />);
    expect(
      screen.getByRole("link", { name: "Discuss this concept" }),
    ).toHaveAttribute("href", "/contact?for=fleet");
    expect(screen.getByRole("link", { name: "RABOS" })).toHaveAttribute(
      "href",
      "/products/riddoff-erp",
    );
  });

  it("explains member, trainer and gym owner workflows under one MVBYOND account", () => {
    show(<Product id="mvbyond" />);
    expect(screen.getByText("Member").closest("details")).toHaveAttribute(
      "open",
    );
    fireEvent.click(screen.getByText("Trainer"));
    expect(screen.getByText(/Check the roster/)).toBeVisible();
    fireEvent.click(screen.getByText("Gym owner"));
    expect(
      screen.getByText(/memberships.*timetables.*check-ins/i),
    ).toBeVisible();
    expect(
      screen.getByRole("link", { name: "Ask about early access" }),
    ).toHaveAttribute("href", "/contact?for=mvbyond");
  });
});

it("keeps Academy filters distinct and restores the full catalogue", () => {
  show(<Academy />);
  const catalogue = within(
    screen.getByRole("region", { name: "Programme catalogue" }),
  );
  const paths = () =>
    catalogue.getAllByRole("link").map((link) => link.getAttribute("href"));
  const all = paths();
  expect(all).toHaveLength(12);
  fireEvent.click(catalogue.getByRole("button", { name: "Project bootcamps" }));
  const bootcamps = paths();
  expect(bootcamps).toHaveLength(6);
  expect(bootcamps).toContain("/courses/ai-quality-inspector");
  fireEvent.click(catalogue.getByRole("button", { name: "Self-paced" }));
  expect(paths()).toHaveLength(6);
  expect(paths()).toContain("/courses/ai-agents-orchestration");
  expect(paths().filter((path) => bootcamps.includes(path))).toHaveLength(0);
  fireEvent.click(catalogue.getByRole("button", { name: "All programmes" }));
  expect(paths()).toEqual(all);
  expect(
    screen.getByRole("link", { name: "Looking for careers?" }),
  ).toHaveAttribute("href", "/company/careers");
});
