import React, { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, describe, expect, it, vi } from "vitest";
import { scrollToTop, useScrollToTop } from "../scroll";

(globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

let container: HTMLDivElement | null = null;
let root: Root | null = null;

afterEach(() => {
  if (root) {
    act(() => {
      root?.unmount();
    });
    root = null;
  }
  if (container) {
    container.remove();
    container = null;
  }
  vi.restoreAllMocks();
});

function Harness({ dep }: { dep: string }) {
  useScrollToTop([dep]);
  return <div>{dep}</div>;
}

describe("scrollToTop & useScrollToTop", () => {
  it("resets window, documentElement, and body scroll offsets when no container is passed", () => {
    const scrollSpy = vi.fn();
    Object.defineProperty(window, "scrollTo", { value: scrollSpy, writable: true });
    document.documentElement.scrollTop = 420;
    document.body.scrollTop = 310;

    scrollToTop();

    expect(scrollSpy).toHaveBeenCalledWith(0, 0);
    expect(document.documentElement.scrollTop).toBe(0);
    expect(document.body.scrollTop).toBe(0);
  });

  it("resets only the target container when an element is passed", () => {
    const scrollSpy = vi.fn();
    Object.defineProperty(window, "scrollTo", { value: scrollSpy, writable: true });
    const el = document.createElement("div");
    el.scrollTop = 280;

    scrollToTop(el);

    expect(el.scrollTop).toBe(0);
    expect(scrollSpy).not.toHaveBeenCalled();
  });

  it("scrolls to top on mount and dependency changes, and cancels pending rAF on unmount", () => {
    const scrollSpy = vi.fn();
    const callbacks = new Map<number, FrameRequestCallback>();
    let nextId = 1;
    const rafSpy = vi.fn((cb: FrameRequestCallback) => {
      const id = nextId++;
      callbacks.set(id, cb);
      return id;
    });
    const cancelSpy = vi.fn((id: number) => {
      callbacks.delete(id);
    });

    Object.defineProperty(window, "scrollTo", { value: scrollSpy, writable: true });
    Object.defineProperty(window, "requestAnimationFrame", { value: rafSpy, writable: true });
    Object.defineProperty(window, "cancelAnimationFrame", { value: cancelSpy, writable: true });

    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);

    act(() => {
      root?.render(<Harness dep="topic-1" />);
    });
    expect(scrollSpy).toHaveBeenCalledTimes(1);
    expect(rafSpy).toHaveBeenCalledTimes(1);

    // Flush scheduled frame
    const firstCb = callbacks.get(1);
    firstCb?.(16);
    expect(scrollSpy).toHaveBeenCalledTimes(2);

    // Switching topic triggers another immediate + next-frame reset
    act(() => {
      root?.render(<Harness dep="topic-2" />);
    });
    expect(scrollSpy).toHaveBeenCalledTimes(3);
    expect(rafSpy).toHaveBeenCalledTimes(2);

    // Unmounting before the second frame fires cancels it
    act(() => {
      root?.unmount();
    });
    root = null;
    expect(cancelSpy).toHaveBeenCalledWith(2);
  });
});
