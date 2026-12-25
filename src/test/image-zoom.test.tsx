import { fireEvent, render, screen, cleanup } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ImageZoom } from "@/components/ImageZoom";

vi.mock("@/lib/i18n", () => ({ useTr: () => (text: string) => text }));
vi.stubGlobal("ResizeObserver", class { observe() {} disconnect() {} });
afterEach(cleanup);

describe("interior image zoom", () => {
  it("opens enlarged immediately and centers the product instead of the room", () => {
    render(<ImageZoom src="/room.jpg" alt="Interior" x={60} y={75} />);
    fireEvent.click(screen.getByRole("button", { name: "Увеличить изображение: Interior" }));
    expect(screen.getByRole("dialog").querySelectorAll("button")).toHaveLength(1);
    const image = screen.getByRole("img");
    const frame = image.parentElement!;
    Object.defineProperties(image, { clientWidth: { value: 1800 }, clientHeight: { value: 2250 } });
    Object.defineProperties(frame, { clientWidth: { value: 800 }, clientHeight: { value: 600 } });
    fireEvent.load(image);
    expect(frame.scrollLeft).toBe(1080);
    expect(frame.scrollTop).toBe(1687.5);
    expect(image.style.margin).toBe("300px 400px");
    fireEvent.click(screen.getByRole("button", { name: "Закрыть" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
  it("shows the complete catalog product with only a close control", () => {
    render(<ImageZoom src="/product.jpg" alt="Catalog product" product />);
    fireEvent.click(screen.getByRole("button", { name: "Увеличить изображение: Catalog product" }));
    const dialog = screen.getByRole("dialog");
    expect(dialog.querySelectorAll("button")).toHaveLength(1);
    expect(screen.getByRole("img").parentElement).toHaveClass("product");
    fireEvent.click(screen.getByRole("button", { name: "Закрыть" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
});