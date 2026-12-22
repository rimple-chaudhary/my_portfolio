import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import Contact from "./Contact";

const fetchMock = vi.fn();
const status = () => screen.getByRole("status");
const submit = () => userEvent.click(screen.getByRole("button", { name: "Send message" }));

const fillIn = async (values = {}) => {
  const fields = { Name: "Asha", Email: "asha@example.com", Subject: "Hello", Message: "Hi there", ...values };
  for (const [label, value] of Object.entries(fields)) {
    await userEvent.type(screen.getByLabelText(label), value);
  }
};

beforeEach(() => {
  fetchMock.mockReset();
  vi.stubGlobal("fetch", fetchMock);
  render(<Contact />);
});

describe("Contact form", () => {
  it("flags every empty field, focuses the first and sends nothing", async () => {
    await submit();

    ["Name", "Email", "Subject", "Message"].forEach((label) =>
      expect(screen.getByLabelText(label)).toBeInvalid()
    );
    expect(screen.getByLabelText("Name")).toHaveFocus();
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("rejects a malformed email and clears the error on edit", async () => {
    await fillIn({ Email: "asha@example" });
    await submit();
    expect(screen.getByLabelText("Email")).toBeInvalid();
    expect(fetchMock).not.toHaveBeenCalled();

    await userEvent.type(screen.getByLabelText("Email"), ".com");
    expect(screen.getByLabelText("Email")).toBeValid();
  });

  it("sends the message, confirms and clears the form", async () => {
    fetchMock.mockResolvedValue(Response.json({ success: true }));
    await fillIn();
    await submit();

    const body = fetchMock.mock.calls[0][1].body;
    expect(Object.fromEntries(body)).toMatchObject({ name: "Asha", email: "asha@example.com", message: "Hi there" });
    expect(status()).toHaveTextContent(/on its way/);
    expect(screen.getByLabelText("Message")).toHaveValue("");
  });

  it("keeps the message when sending fails", async () => {
    fetchMock.mockRejectedValue(new TypeError("offline"));
    await fillIn();
    await submit();

    expect(status()).toHaveTextContent(/email me directly/);
    expect(screen.getByLabelText("Message")).toHaveValue("Hi there");
  });
});
