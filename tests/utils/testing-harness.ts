/**
 * Comprehensive Testing Harness for AI-Learning-Game
 * Provides DOM environment, React 19 test renderer, event dispatching,
 * matchers, waitFor utilities, and standard Vitest/RTL API interfaces.
 */

import React, { type ReactElement } from "react";
import { createRoot, type Root } from "react-dom/client";
export const act = React.act;

export class EventTarget {
  private _listeners = new Map<string, Set<{ cb: (e: any) => void; capture: boolean }>>();

  addEventListener(type: string, cb: (e: any) => void, options?: boolean | { capture?: boolean }) {
    if (!this._listeners.has(type)) {
      this._listeners.set(type, new Set());
    }
    const capture = typeof options === "boolean" ? options : !!(options && options.capture);
    this._listeners.get(type)!.add({ cb, capture });
  }

  removeEventListener(type: string, cb: (e: any) => void) {
    if (this._listeners.has(type)) {
      const set = this._listeners.get(type)!;
      for (const item of set) {
        if (item.cb === cb) {
          set.delete(item);
        }
      } 
    }
  }

  dispatchEvent(event: any): boolean {
    if (!event.target) event.target = this;
    event.currentTarget = this;

    const path: any[] = [];
    let cur: any = this;
    while (cur) {
      path.push(cur);
      cur = cur.parentNode;
    }
    if (typeof window !== "undefined" && !path.includes(window)) {
      path.push(window);
    }

    // Capture phase
    for (let i = path.length - 1; i >= 0; i--) {
      const node = path[i];
      event.currentTarget = node;
      const set = node._listeners ? node._listeners.get(event.type) : null;
      if (set) {
        for (const item of set) {
          if (item.capture) {
            try { item.cb(event); } catch (err) { console.error(err); }
          }
        }
      }
      if (event.cancelBubble) break;
    }

    // Bubble phase
    if (!event.cancelBubble && event.bubbles !== false) {
      for (let i = 0; i < path.length; i++) {
        const node = path[i];
        event.currentTarget = node;
        const set = node._listeners ? node._listeners.get(event.type) : null;
        if (set) {
          for (const item of set) {
            if (!item.capture) {
              try { item.cb(event); } catch (err) { console.error(err); }
            }
          }
        }
        if (event.cancelBubble) break;
      }
    }

    return !event.defaultPrevented;
  }
}

export class DOMNode extends EventTarget {
  public nodeType: number;
  public nodeName: string;
  public childNodes: DOMNode[] = [];
  public parentNode: DOMNode | null = null;
  public ownerDocument: DOMDocument | null = null;
  public nodeValue: string | null = null;

  constructor(nodeType: number, nodeName: string) {
    super();
    this.nodeType = nodeType;
    this.nodeName = nodeName;
    if (typeof global !== "undefined" && (global as any).document) {
      this.ownerDocument = (global as any).document;
    }
  }

  get firstChild(): DOMNode | null {
    return this.childNodes[0] || null;
  }

  get lastChild(): DOMNode | null {
    return this.childNodes[this.childNodes.length - 1] || null;
  }

  get nextSibling(): DOMNode | null {
    if (!this.parentNode) return null;
    const idx = this.parentNode.childNodes.indexOf(this);
    return idx >= 0 && idx < this.parentNode.childNodes.length - 1 ? this.parentNode.childNodes[idx + 1] : null;
  }

  get previousSibling(): DOMNode | null {
    if (!this.parentNode) return null;
    const idx = this.parentNode.childNodes.indexOf(this);
    return idx > 0 ? this.parentNode.childNodes[idx - 1] : null;
  }

  appendChild<T extends DOMNode>(child: T): T {
    if (child.parentNode) {
      child.parentNode.removeChild(child);
    }
    this.childNodes.push(child);
    child.parentNode = this;
    child.ownerDocument = this.ownerDocument || ((global as any).document as DOMDocument);
    return child;
  }

  removeChild<T extends DOMNode>(child: T): T {
    const idx = this.childNodes.indexOf(child);
    if (idx !== -1) {
      this.childNodes.splice(idx, 1);
      child.parentNode = null;
    }
    return child;
  }

  insertBefore<T extends DOMNode>(newChild: T, refChild: DOMNode | null): T {
    if (!refChild) return this.appendChild(newChild);
    if (newChild.parentNode) newChild.parentNode.removeChild(newChild);
    const idx = this.childNodes.indexOf(refChild);
    if (idx !== -1) {
      this.childNodes.splice(idx, 0, newChild);
      newChild.parentNode = this;
      newChild.ownerDocument = this.ownerDocument || ((global as any).document as DOMDocument);
    } else {
      this.appendChild(newChild);
    }
    return newChild;
  }

  replaceChild<T extends DOMNode>(newChild: T, oldChild: DOMNode): T {
    this.insertBefore(newChild, oldChild);
    this.removeChild(oldChild);
    return newChild;
  }

  get textContent(): string {
    if (this.nodeType === 3) return this.nodeValue || "";
    return this.childNodes.map((c) => c.textContent).join("");
  }

  set textContent(v: string) {
    this.childNodes = [];
    if (this.nodeType === 3) {
      this.nodeValue = String(v);
    } else if (v) {
      this.appendChild(new DOMText(String(v)));
    }
  }

  contains(other: DOMNode | null): boolean {
    if (!other) return false;
    if (other === this) return true;
    for (const child of this.childNodes) {
      if (child.contains && child.contains(other)) return true;
    }
    return false;
  }
}

export class DOMText extends DOMNode {
  public data: string;

  constructor(data: string = "") {
    super(3, "#text");
    this.nodeValue = String(data);
    this.data = String(data);
  }
}

export class DOMElement extends DOMNode {
  public tagName: string;
  public attributes = new Map<string, string>();
  public style: Record<string, any> = {};
  public className = "";
  public id = "";
  public title = "";
  public placeholder = "";
  public disabled = false;
  public type = "";
  private _value = "";

  constructor(tagName: string) {
    super(1, tagName.toUpperCase());
    this.tagName = tagName.toUpperCase();
  }

  get value(): string {
    return this._value;
  }

  set value(v: string) {
    this._value = String(v);
  }

  setAttribute(name: string, value: string | number | boolean) {
    const str = String(value);
    this.attributes.set(name, str);
    if (name === "id") this.id = str;
    if (name === "class" || name === "className") this.className = str;
    if (name === "value") this._value = str;
    if (name === "title") this.title = str;
    if (name === "placeholder") this.placeholder = str;
    if (name === "type") this.type = str;
    if (name === "disabled") this.disabled = true;
  }

  getAttribute(name: string): string | null {
    if (name === "id") return this.id || null;
    if (name === "class" || name === "className") return this.className || null;
    if (name === "value") return this._value || null;
    if (name === "title") return this.title || null;
    if (name === "placeholder") return this.placeholder || null;
    if (name === "type") return this.type || null;
    if (name === "disabled") return this.disabled ? "" : null;
    return this.attributes.get(name) ?? null;
  }

  hasAttribute(name: string): boolean {
    if (name === "id") return !!this.id;
    if (name === "class" || name === "className") return !!this.className;
    if (name === "disabled") return this.disabled;
    return this.attributes.has(name);
  }

  removeAttribute(name: string) {
    this.attributes.delete(name);
    if (name === "id") this.id = "";
    if (name === "class" || name === "className") this.className = "";
    if (name === "disabled") this.disabled = false;
  }

  focus() {
    if ((global as any).document) {
      (global as any).document.activeElement = this;
    }
    this.dispatchEvent({ type: "focus", bubbles: false, cancelable: false });
  }

  blur() {
    if ((global as any).document && (global as any).document.activeElement === this) {
      (global as any).document.activeElement = (global as any).document.body;
    }
    this.dispatchEvent({ type: "blur", bubbles: false, cancelable: false });
  }

  click() {
    this.dispatchEvent({
      type: "click",
      bubbles: true,
      cancelable: true,
      button: 0,
      target: this,
      currentTarget: this,
    });
  }

  querySelector(selector: string): DOMElement | null {
    const list = this.querySelectorAll(selector);
    return list.length > 0 ? list[0] : null;
  }

  querySelectorAll(selector: string): DOMElement[] {
    const results: DOMElement[] = [];
    const selectors = selector.split(",").map((s) => s.trim());

    const matches = (el: DOMElement): boolean => {
      return selectors.some((sel) => {
        if (sel === "*") return true;
        if (sel.startsWith("#")) {
          return el.id === sel.slice(1);
        }
        if (sel.startsWith(".")) {
          const cls = sel.slice(1);
          return el.className.split(/\s+/).includes(cls);
        }
        return el.tagName.toLowerCase() === sel.toLowerCase();
      });
    };

    const traverse = (node: DOMNode) => {
      if (node.nodeType === 1) {
        const el = node as DOMElement;
        if (matches(el)) {
          results.push(el);
        }
      }
      for (const child of node.childNodes) {
        traverse(child);
      }
    };

    for (const child of this.childNodes) {
      traverse(child);
    }

    return results;
  }
}

export class DOMDocument extends DOMNode {
  public documentElement: DOMElement;
  public body: DOMElement;
  public head: DOMElement;
  public activeElement: DOMElement;
  public defaultView: any;

  constructor() {
    super(9, "#document");
    this.ownerDocument = this;
    this.documentElement = new DOMElement("HTML");
    this.documentElement.ownerDocument = this;
    this.body = new DOMElement("BODY");
    this.body.ownerDocument = this;
    this.head = new DOMElement("HEAD");
    this.head.ownerDocument = this;

    this.documentElement.appendChild(this.head);
    this.documentElement.appendChild(this.body);
    this.appendChild(this.documentElement);

    this.activeElement = this.body;
    this.defaultView = (global as any).window || global;
  }

  createElement(tagName: string): DOMElement {
    const el = new DOMElement(tagName);
    el.ownerDocument = this;
    return el;
  }

  createElementNS(_ns: string, tagName: string): DOMElement {
    return this.createElement(tagName);
  }

  createTextNode(data: string): DOMText {
    const t = new DOMText(data);
    t.ownerDocument = this;
    return t;
  }

  createComment(): DOMNode {
    const c = new DOMNode(8, "#comment");
    c.ownerDocument = this;
    return c;
  }

  createDocumentFragment(): DOMNode {
    const f = new DOMNode(11, "#document-fragment");
    f.ownerDocument = this;
    return f;
  }

  getElementById(id: string): DOMElement | null {
    return this.body.querySelector("#" + id);
  }

  querySelector(selector: string): DOMElement | null {
    return this.body.querySelector(selector);
  }

  querySelectorAll(selector: string): DOMElement[] {
    return this.body.querySelectorAll(selector);
  }
}

export function initializeDOMEnvironment() {
  const windowEventTarget = new EventTarget();
  (global as any).addEventListener = windowEventTarget.addEventListener.bind(windowEventTarget);
  (global as any).removeEventListener = windowEventTarget.removeEventListener.bind(windowEventTarget);
  (global as any).dispatchEvent = windowEventTarget.dispatchEvent.bind(windowEventTarget);

  (global as any).IS_REACT_ACT_ENVIRONMENT = true;

  const doc = new DOMDocument();
  (global as any).document = doc;
  (global as any).window = global;

  (global as any).Node = DOMNode;
  (global as any).Element = DOMElement;
  (global as any).HTMLElement = DOMElement;
  (global as any).HTMLInputElement = class HTMLInputElement extends DOMElement {};
  (global as any).HTMLButtonElement = class HTMLButtonElement extends DOMElement {};
  (global as any).HTMLTextAreaElement = class HTMLTextAreaElement extends DOMElement {};
  (global as any).HTMLSelectElement = class HTMLSelectElement extends DOMElement {};
  (global as any).HTMLDivElement = class HTMLDivElement extends DOMElement {};
  (global as any).HTMLSpanElement = class HTMLSpanElement extends DOMElement {};
  (global as any).HTMLParagraphElement = class HTMLParagraphElement extends DOMElement {};
  (global as any).HTMLHeadingElement = class HTMLHeadingElement extends DOMElement {};
  (global as any).HTMLIFrameElement = class HTMLIFrameElement extends DOMElement {};
  (global as any).Text = DOMText;
  (global as any).EventTarget = EventTarget;

  if (!(global as any).navigator) {
    (global as any).navigator = {
      userAgent: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36",
      mediaDevices: {},
    };
  }
}

export interface RenderResult {
  container: DOMElement;
  unmount: () => void;
  rerender: (ui: ReactElement) => void;
  debug: () => void;
}

let activeRoots: { root: Root; container: DOMElement }[] = [];

export function cleanup() {
  for (const { root, container } of activeRoots) {
    try {
      act(() => {
        root.unmount();
      });
    } catch {
      // ignore
    }
  }
  activeRoots = [];
  if (typeof global !== "undefined" && (global as any).document && (global as any).document.body) {
    (global as any).document.body.childNodes = [];
  }
}

export function render(ui: ReactElement): RenderResult {
  const container = (global as any).document.createElement("div");
  (global as any).document.body.appendChild(container);

  const root = createRoot(container as unknown as HTMLElement);
  activeRoots.push({ root, container });

  act(() => {
    root.render(ui);
  });

  return {
    container,
    unmount: () => {
      act(() => {
        root.unmount();
      });
      if (container.parentNode) {
        container.parentNode.removeChild(container);
      }
    },
    rerender: (newUi: ReactElement) => {
      act(() => {
        root.render(newUi);
      });
    },
    debug: () => {
      console.log("Container textContent:", container.textContent);
    },
  };
}

export const screen = {
  getByText: (textOrRegex: string | RegExp): DOMElement => {
    const match = screen.queryByText(textOrRegex);
    if (!match) {
      throw new Error(`Unable to find element with text matching ${textOrRegex}. Body: "${(global as any).document.body.textContent}"`);
    }
    return match;
  },

  queryByText: (textOrRegex: string | RegExp): DOMElement | null => {
    const traverse = (node: DOMNode): DOMElement | null => {
      if (node.nodeType === 1) {
        const el = node as DOMElement;
        const text = el.textContent;
        const isMatch = typeof textOrRegex === "string" ? text.includes(textOrRegex) : textOrRegex.test(text);
        if (isMatch) {
          for (const child of el.childNodes) {
            const deeper = traverse(child);
            if (deeper) return deeper;
          }
          return el;
        }
      }
      for (const child of node.childNodes) {
        const res = traverse(child);
        if (res) return res;
      }
      return null;
    };
    return traverse((global as any).document.body);
  },

  findByText: async (textOrRegex: string | RegExp, options?: { timeout?: number }): Promise<DOMElement> => {
    return waitFor(() => screen.getByText(textOrRegex), options);
  },

  getByRole: (role: string, options?: { name?: string | RegExp }): DOMElement => {
    const elements: DOMElement[] = (global as any).document.querySelectorAll(
      role === "button" ? "button" : role === "textbox" ? "input" : role === "heading" ? "h1, h2, h3" : "*"
    );
    for (const el of elements) {
      if (options && options.name) {
        const accessibleNames = [
          el.getAttribute("aria-label"),
          el.title,
          el.getAttribute("title"),
          el.textContent,
        ].filter(Boolean) as string[];

        const matches = accessibleNames.some((nameCandidate) =>
          typeof options.name === "string"
            ? nameCandidate.includes(options.name)
            : options.name!.test(nameCandidate)
        );
        if (matches) return el;
      } else {
        return el;
      }
    }
    throw new Error(`Unable to find element with role: ${role}`);
  },

  getByPlaceholderText: (text: string | RegExp): DOMElement => {
    const inputs: DOMElement[] = (global as any).document.querySelectorAll("input, textarea");
    for (const el of inputs) {
      const ph = el.placeholder || el.getAttribute("placeholder") || "";
      const matches = typeof text === "string" ? ph.includes(text) : text.test(ph);
      if (matches) return el;
    }
    throw new Error(`Unable to find element with placeholder matching: ${text}`);
  },

  getByTestId: (testId: string): DOMElement => {
    const el = (global as any).document.querySelector(`[data-testid="${testId}"]`);
    if (!el) throw new Error(`Unable to find element with data-testid: ${testId}`);
    return el;
  },

  debug: () => {
    console.log("DOM Document Body:\n", (global as any).document.body.textContent);
  },
};

export const fireEvent = {
  click: (element: DOMElement) => {
    act(() => {
      element.click();
    });
  },

  change: (element: DOMElement, eventInit: { target: { value: string } }) => {
    act(() => {
      element.value = eventInit.target.value;
      const propsKey = Object.keys(element).find((k) => k.startsWith("__reactProps"));
      if (propsKey && (element as any)[propsKey]?.onChange) {
        try {
          (element as any)[propsKey].onChange({
            target: { value: eventInit.target.value },
            currentTarget: element,
            preventDefault: () => {},
            stopPropagation: () => {},
          });
        } catch (err) {
          console.error("onChange handler error:", err);
        }
      }
    });
  },

  input: (element: DOMElement, eventInit: { target: { value: string } }) => {
    act(() => {
      element.value = eventInit.target.value;
      const propsKey = Object.keys(element).find((k) => k.startsWith("__reactProps"));
      if (propsKey && (element as any)[propsKey]?.onInput) {
        try {
          (element as any)[propsKey].onInput({
            target: { value: eventInit.target.value },
            currentTarget: element,
            preventDefault: () => {},
            stopPropagation: () => {},
          });
        } catch (err) {
          console.error("onInput handler error:", err);
        }
      }
    });
  },

  keyDown: (element: DOMElement, eventInit: { key: string; [key: string]: any }) => {
    act(() => {
      const propsKey = Object.keys(element).find((k) => k.startsWith("__reactProps"));
      if (propsKey && (element as any)[propsKey]?.onKeyDown) {
        try {
          (element as any)[propsKey].onKeyDown({
            ...eventInit,
            target: element,
            currentTarget: element,
            preventDefault: () => {},
            stopPropagation: () => {},
          });
        } catch (err) {
          console.error("onKeyDown handler error:", err);
        }
      }
      element.dispatchEvent({
        type: "keydown",
        bubbles: true,
        cancelable: true,
        ...eventInit,
        target: element,
      });
    });
  },

  focus: (element: DOMElement) => {
    act(() => {
      element.focus();
    });
  },

  blur: (element: DOMElement) => {
    act(() => {
      element.blur();
    });
  },
};

export async function waitFor<T>(callback: () => T, options: { timeout?: number; interval?: number } = {}): Promise<T> {
  const timeout = options.timeout ?? 2000;
  const interval = options.interval ?? 20;
  const startTime = Date.now();
  let lastError: any = null;

  while (Date.now() - startTime < timeout) {
    try {
      await act(async () => {
        await new Promise((r) => setTimeout(r, 10));
      });
      return callback();
    } catch (err) {
      lastError = err;
      await new Promise((r) => setTimeout(r, interval));
    }
  }
  throw lastError || new Error(`waitFor timed out after ${timeout}ms`);
}

export class MatcherError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "MatcherError";
  }
}

export interface ExpectMatchers {
  toBe: (expected: any) => void;
  toEqual: (expected: any) => void;
  toBeDefined: () => void;
  toBeUndefined: () => void;
  toBeNull: () => void;
  toBeTruthy: () => void;
  toBeFalsy: () => void;
  toBeGreaterThan: (n: number) => void;
  toBeGreaterThanOrEqual: (n: number) => void;
  toBeLessThan: (n: number) => void;
  toContain: (item: any) => void;
  toBeInTheDocument: () => void;
  toHaveTextContent: (textOrRegex: string | RegExp) => void;
  toHaveValue: (expectedValue: string) => void;
  toBeDisabled: () => void;
  toBeEnabled: () => void;
  toHaveBeenCalled: () => void;
  toHaveBeenCalledWith: (...args: any[]) => void;
  toHaveBeenCalledTimes: (count: number) => void;
}

export interface ExpectReturn extends ExpectMatchers {
  not: ExpectMatchers;
}

export function expect(actual: any): ExpectReturn {
  const safeStr = (v: any) => {
    if (v === null) return "null";
    if (v === undefined) return "undefined";
    if (v && v.nodeType) return v.tagName + (v.id ? "#" + v.id : "");
    try {
      return JSON.stringify(v);
    } catch {
      return String(v);
    }
  };

  return {
    toBe: (expected: any) => {
      if (actual !== expected) {
        throw new MatcherError(`Expected ${safeStr(actual)} to be ${safeStr(expected)}`);
      }
    },
    toEqual: (expected: any) => {
      if (safeStr(actual) !== safeStr(expected)) {
        throw new MatcherError(`Expected ${safeStr(actual)} to equal ${safeStr(expected)}`);
      }
    },
    toBeDefined: () => {
      if (actual === undefined) {
        throw new MatcherError("Expected value to be defined, received undefined");
      }
    },
    toBeUndefined: () => {
      if (actual !== undefined) {
        throw new MatcherError(`Expected undefined, received ${safeStr(actual)}`);
      }
    },
    toBeNull: () => {
      if (actual !== null) {
        throw new MatcherError(`Expected null, received ${safeStr(actual)}`);
      }
    },
    toBeTruthy: () => {
      if (!actual) {
        throw new MatcherError(`Expected truthy value, received ${safeStr(actual)}`);
      }
    },
    toBeFalsy: () => {
      if (actual) {
        throw new MatcherError(`Expected falsy value, received ${safeStr(actual)}`);
      }
    },
    toBeGreaterThan: (n: number) => {
      if (!(actual > n)) {
        throw new MatcherError(`Expected ${actual} to be greater than ${n}`);
      }
    },
    toBeGreaterThanOrEqual: (n: number) => {
      if (!(actual >= n)) {
        throw new MatcherError(`Expected ${actual} to be greater than or equal to ${n}`);
      }
    },
    toBeLessThan: (n: number) => {
      if (!(actual < n)) {
        throw new MatcherError(`Expected ${actual} to be less than ${n}`);
      }
    },
    toContain: (item: any) => {
      if (typeof actual === "string") {
        if (!actual.includes(item)) {
          throw new MatcherError(`Expected string "${actual}" to contain "${item}"`);
        }
      } else if (Array.isArray(actual)) {
        if (!actual.includes(item)) {
          throw new MatcherError(`Expected array to contain "${item}"`);
        }
      } else {
        throw new MatcherError(`Cannot run toContain on ${typeof actual}`);
      }
    },
    toBeInTheDocument: () => {
      const doc = (global as any).document;
      if (!actual || !doc.body.contains(actual)) {
        throw new MatcherError("Expected element to be in the document");
      }
    },
    toHaveTextContent: (textOrRegex: string | RegExp) => {
      const content = actual?.textContent || "";
      const matches = typeof textOrRegex === "string" ? content.includes(textOrRegex) : textOrRegex.test(content);
      if (!matches) {
        throw new MatcherError(`Expected element text "${content}" to match ${textOrRegex}`);
      }
    },
    toHaveValue: (expectedValue: string) => {
      if (actual?.value !== expectedValue) {
        throw new MatcherError(`Expected input value "${actual?.value}" to be "${expectedValue}"`);
      }
    },
    toBeDisabled: () => {
      if (!actual?.disabled && actual?.getAttribute?.("disabled") === null) {
        throw new MatcherError("Expected element to be disabled");
      }
    },
    toBeEnabled: () => {
      if (actual?.disabled || actual?.getAttribute?.("disabled") !== null) {
        throw new MatcherError("Expected element to be enabled");
      }
    },
    toHaveBeenCalled: () => {
      if (!actual || !actual.mock || actual.mock.calls.length === 0) {
        throw new MatcherError("Expected spy/mock function to have been called");
      }
    },
    toHaveBeenCalledWith: (...args: any[]) => {
      if (!actual || !actual.mock) {
        throw new MatcherError("Expected a mock function");
      }
      const matched = actual.mock.calls.some((callArgs: any[]) =>
        JSON.stringify(callArgs) === JSON.stringify(args)
      );
      if (!matched) {
        throw new MatcherError(`Expected mock to be called with ${JSON.stringify(args)}`);
      }
    },
    toHaveBeenCalledTimes: (count: number) => {
      const calls = actual?.mock?.calls?.length ?? 0;
      if (calls !== count) {
        throw new MatcherError(`Expected mock to be called ${count} times, but called ${calls} times`);
      }
    },
    not: {
      toBe: (expected: any) => {
        if (actual === expected) {
          throw new MatcherError(`Expected ${safeStr(actual)} NOT to be ${safeStr(expected)}`);
        }
      },
      toEqual: (expected: any) => {
        if (safeStr(actual) === safeStr(expected)) {
          throw new MatcherError(`Expected ${safeStr(actual)} NOT to equal ${safeStr(expected)}`);
        }
      },
      toBeDefined: () => {
        if (actual !== undefined) {
          throw new MatcherError(`Expected value to be undefined, received ${safeStr(actual)}`);
        }
      },
      toBeUndefined: () => {
        if (actual === undefined) {
          throw new MatcherError("Expected value to be defined");
        }
      },
      toBeNull: () => {
        if (actual === null) {
          throw new MatcherError("Expected value NOT to be null");
        }
      },
      toBeTruthy: () => {
        if (actual) {
          throw new MatcherError(`Expected value NOT to be truthy, received ${safeStr(actual)}`);
        }
      },
      toBeFalsy: () => {
        if (!actual) {
          throw new MatcherError(`Expected value NOT to be falsy, received ${safeStr(actual)}`);
        }
      },
      toBeGreaterThan: (n: number) => {
        if (actual > n) {
          throw new MatcherError(`Expected ${actual} NOT to be greater than ${n}`);
        }
      },
      toBeGreaterThanOrEqual: (n: number) => {
        if (actual >= n) {
          throw new MatcherError(`Expected ${actual} NOT to be greater than or equal to ${n}`);
        }
      },
      toBeLessThan: (n: number) => {
        if (actual < n) {
          throw new MatcherError(`Expected ${actual} NOT to be less than ${n}`);
        }
      },
      toContain: (item: any) => {
        if (typeof actual === "string") {
          if (actual.includes(item)) {
            throw new MatcherError(`Expected string "${actual}" NOT to contain "${item}"`);
          }
        } else if (Array.isArray(actual)) {
          if (actual.includes(item)) {
            throw new MatcherError(`Expected array NOT to contain "${item}"`);
          }
        }
      },
      toBeInTheDocument: () => {
        const doc = (global as any).document;
        if (actual && doc.body.contains(actual)) {
          throw new MatcherError("Expected element NOT to be in the document");
        }
      },
      toHaveTextContent: (textOrRegex: string | RegExp) => {
        const content = actual?.textContent || "";
        const matches = typeof textOrRegex === "string" ? content.includes(textOrRegex) : textOrRegex.test(content);
        if (matches) {
          throw new MatcherError(`Expected element text "${content}" NOT to match ${textOrRegex}`);
        }
      },
      toHaveValue: (expectedValue: string) => {
        if (actual?.value === expectedValue) {
          throw new MatcherError(`Expected input value "${actual?.value}" NOT to be "${expectedValue}"`);
        }
      },
      toBeDisabled: () => {
        if (actual?.disabled || actual?.getAttribute?.("disabled") !== null) {
          throw new MatcherError("Expected element NOT to be disabled");
        }
      },
      toBeEnabled: () => {
        if (!actual?.disabled && actual?.getAttribute?.("disabled") === null) {
          throw new MatcherError("Expected element NOT to be enabled");
        }
      },
      toHaveBeenCalled: () => {
        if (actual && actual.mock && actual.mock.calls.length > 0) {
          throw new MatcherError("Expected spy/mock function NOT to have been called");
        }
      },
      toHaveBeenCalledWith: (...args: any[]) => {
        if (!actual || !actual.mock) {
          throw new MatcherError("Expected a mock function");
        }
        const matched = actual.mock.calls.some((callArgs: any[]) =>
          JSON.stringify(callArgs) === JSON.stringify(args)
        );
        if (matched) {
          throw new MatcherError(`Expected mock NOT to be called with ${JSON.stringify(args)}`);
        }
      },
      toHaveBeenCalledTimes: (count: number) => {
        const calls = actual?.mock?.calls?.length ?? 0;
        if (calls === count) {
          throw new MatcherError(`Expected mock NOT to be called ${count} times`);
        }
      },
    },
  };
}

export const vi = {
  fn: (impl?: (...args: any[]) => any) => {
    const calls: any[][] = [];
    const results: any[] = [];

    const mockFn: any = (...args: any[]) => {
      calls.push(args);
      let result;
      if (impl) {
        result = impl(...args);
      }
      results.push(result);
      return result;
    };

    mockFn.mock = {
      calls,
      results,
      get lastCall() {
        return calls[calls.length - 1];
      },
    };

    mockFn.mockImplementation = (newImpl: (...args: any[]) => any) => {
      impl = newImpl;
      return mockFn;
    };

    mockFn.mockReturnValue = (val: any) => {
      impl = () => val;
      return mockFn;
    };

    mockFn.mockResolvedValue = (val: any) => {
      impl = () => Promise.resolve(val);
      return mockFn;
    };

    mockFn.mockClear = () => {
      calls.length = 0;
      results.length = 0;
    };

    return mockFn;
  },

  spyOn: (obj: any, methodName: string) => {
    const original = obj[methodName];
    const mock = vi.fn(original ? original.bind(obj) : undefined);
    obj[methodName] = mock;
    return mock;
  },

  clearAllMocks: () => {},
};

// ── Test Runner Test Registry ──────────────────────────────────────

export interface TestCase {
  title: string;
  fn: () => void | Promise<void>;
  timeout?: number;
}

export interface TestSuite {
  title: string;
  tests: TestCase[];
  beforeEachHooks: (() => void | Promise<void>)[];
  afterEachHooks: (() => void | Promise<void>)[];
  beforeAllHooks: (() => void | Promise<void>)[];
  afterAllHooks: (() => void | Promise<void>)[];
}

export const globalBeforeEachHooks: (() => void | Promise<void>)[] = [];
export const globalAfterEachHooks: (() => void | Promise<void>)[] = [];
export const globalBeforeAllHooks: (() => void | Promise<void>)[] = [];
export const globalAfterAllHooks: (() => void | Promise<void>)[] = [];

export const registeredSuites: TestSuite[] = [];
let currentSuite: TestSuite | null = null;

export function describe(title: string, fn: () => void) {
  const parent = currentSuite;
  const suite: TestSuite = {
    title: parent ? `${parent.title} > ${title}` : title,
    tests: [],
    beforeEachHooks: parent ? [...parent.beforeEachHooks] : [...globalBeforeEachHooks],
    afterEachHooks: parent ? [...parent.afterEachHooks] : [...globalAfterEachHooks],
    beforeAllHooks: parent ? [...parent.beforeAllHooks] : [...globalBeforeAllHooks],
    afterAllHooks: parent ? [...parent.afterAllHooks] : [...globalAfterAllHooks],
  };
  currentSuite = suite;
  registeredSuites.push(suite);
  fn();
  currentSuite = parent;
}

export function it(title: string, fn: () => void | Promise<void>) {
  if (!currentSuite) {
    describe("Default Suite", () => {
      it(title, fn);
    });
    return;
  }
  currentSuite.tests.push({ title, fn });
}

export const test = it;

export function beforeEach(fn: () => void | Promise<void>) {
  if (currentSuite) {
    currentSuite.beforeEachHooks.push(fn);
  } else {
    globalBeforeEachHooks.push(fn);
  }
}

export function afterEach(fn: () => void | Promise<void>) {
  if (currentSuite) {
    currentSuite.afterEachHooks.push(fn);
  } else {
    globalAfterEachHooks.push(fn);
  }
}

export function beforeAll(fn: () => void | Promise<void>) {
  if (currentSuite) {
    currentSuite.beforeAllHooks.push(fn);
  } else {
    globalBeforeAllHooks.push(fn);
  }
}

export function afterAll(fn: () => void | Promise<void>) {
  if (currentSuite) {
    currentSuite.afterAllHooks.push(fn);
  } else {
    globalAfterAllHooks.push(fn);
  }
}