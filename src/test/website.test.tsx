import { fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import App from "../App";
import { pages, byId } from "../site/routes";

function openPage(path: string) {
  return render(
    <MemoryRouter
      initialEntries={[path]}
      future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
    >
      <App />
    </MemoryRouter>,
  );
}
beforeEach(() => {
  vi.stubGlobal("scrollTo", vi.fn());
  const dialog = HTMLDialogElement.prototype;
  dialog.showModal = function () {
    this.open = true;
  };
  dialog.close = function () {
    this.open = false;
  };
});
afterEach(() => {
  vi.unstubAllGlobals();
  Reflect.deleteProperty(HTMLDialogElement.prototype, "showModal");
  Reflect.deleteProperty(HTMLDialogElement.prototype, "close");
});

describe("Website journeys", () => {
  it("has a single destination for each catalogue entry and topic", () => {
    expect(pages.length).toBe(58);
    expect(new Set(pages.map((p) => p.id)).size).toBe(pages.length);
    expect(new Set(pages.map((p) => p.path)).size).toBe(pages.length);
    expect(byId.mvbyond.path).toBe("/products/mvbyond");
  });
  it("carries the product into an editable email draft and safely encodes user text", async () => {
    openPage("/contact?for=mvbyond");
    expect(screen.getByRole("combobox")).toHaveValue("mvbyond");
    for (const [label, value] of [
      ["Your name", "Example Name"],
      ["Email address", "test+site@example.org"],
      ["Message", "Gym demo? &cc=x <a>"],
    ]) {
      fireEvent.change(screen.getByLabelText(label), { target: { value } });
    }
    fireEvent.click(screen.getByRole("button", { name: "Preview email" }));
    const dialog = within(screen.getByRole("dialog"));
    const url = new URL(
      dialog
        .getByRole("link", { name: "Open email app" })
        .getAttribute("href")!,
    );
    expect(url.protocol).toBe("mailto:");
    expect(url.pathname).toBe("system@riddoff.com");
    expect(url.searchParams.get("subject")).toBe("MVBYOND");
    expect(url.searchParams.get("body")).toBe(
      "Gym demo? &cc=x <a>\r\n\r\nExample Name\r\ntest+site@example.org",
    );
    expect(url.searchParams.has("cc")).toBe(false);
    fireEvent.click(dialog.getByRole("button", { name: "Edit draft" }));
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(screen.getByLabelText("Message")).toHaveValue("Gym demo? &cc=x <a>");
  });
  it("drops unrecognised topic parameters", () => {
    openPage("/contact?for=constructor");
    expect(screen.getByRole("combobox")).toHaveValue("");
  });
  it("recovers from an unknown URL via catalogue search and updates the title", async () => {
    openPage("/unknown");
    fireEvent.click(screen.getByRole("button", { name: "Search the site" }));
    const dialog = within(screen.getByRole("dialog"));
    const search = dialog.getByRole("searchbox");
    expect(search).toHaveFocus();
    fireEvent.change(search, { target: { value: "MvByOnD" } });
    fireEvent.click(dialog.getByRole("link", { name: /MVBYOND/ }));
    await screen.findByRole("button", { name: "Open menu" });
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(document.title).toContain("MVBYOND");
    expect(document.body.classList.contains("modal")).toBe(false);
  });
  it("uses customer and course portal destinations on the right pages", async () => {
    const app = openPage("/rabos");
    expect(
      await screen.findByRole("link", { name: "Customer login" }),
    ).toHaveAttribute("href", "https://erp.riddoff.com");
    app.unmount();
    openPage("/careers");
    expect(
      await screen.findByRole("link", { name: "Education portal" }),
    ).toHaveAttribute("href", "https://ed.riddoff.com/");
  });
});
