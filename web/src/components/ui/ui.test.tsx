// Copyright (c) 2026 Zainab Alawi. All rights reserved.

import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Check, Search } from "lucide-react";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { axeViolations } from "@/test/axe";
import {
  Badge,
  Button,
  Card,
  Checkbox,
  Chip,
  Dialog,
  DialogContent,
  DialogTrigger,
  Field,
  IconButton,
  Input,
  Select,
  Switch,
  Textarea,
} from ".";

describe("Button", () => {
  it("blocks clicks and reports busy while loading", async () => {
    const onClick = vi.fn();
    render(
      <Button loading onClick={onClick}>
        Save
      </Button>,
    );
    const button = screen.getByRole("button", { name: "Save" });
    expect(button).toBeDisabled();
    expect(button).toHaveAttribute("aria-busy", "true");
    await userEvent.click(button);
    expect(onClick).not.toHaveBeenCalled();
  });

  it("is a plain button (never submits a form by accident)", () => {
    render(<Button icon={<Check aria-hidden />}>Approve</Button>);
    expect(screen.getByRole("button", { name: "Approve" })).toHaveAttribute("type", "button");
  });

  it("styles a link instead with asChild", () => {
    render(
      <Button asChild variant="secondary">
        <a href="https://example.com">Open the tree</a>
      </Button>,
    );
    const link = screen.getByRole("link", { name: "Open the tree" });
    expect(link).toHaveClass("border-accent");
  });
});

describe("IconButton", () => {
  it("is named by its label for screen readers", () => {
    render(
      <IconButton label="Search">
        <Search aria-hidden />
      </IconButton>,
    );
    expect(screen.getByRole("button", { name: "Search" })).toBeInTheDocument();
  });
});

describe("Field", () => {
  it("links the label, hint and error to its control", () => {
    render(
      <Field label="Email" hint="We never share it." error="Please write a valid email address.">
        <Input type="email" />
      </Field>,
    );
    const input = screen.getByLabelText("Email");
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(input).toHaveAccessibleDescription(
      "We never share it. Please write a valid email address.",
    );
  });

  it("works the same for Select and Textarea", () => {
    render(
      <>
        <Field label="Branch">
          <Select>
            <option>First</option>
          </Select>
        </Field>
        <Field label="A memory">
          <Textarea />
        </Field>
      </>,
    );
    expect(screen.getByLabelText("Branch").tagName).toBe("SELECT");
    expect(screen.getByLabelText("A memory").tagName).toBe("TEXTAREA");
  });
});

describe("Chip", () => {
  it("announces its on/off state", async () => {
    function Toggle() {
      const [on, setOn] = useState(false);
      return (
        <Chip selected={on} onClick={() => setOn(!on)}>
          Living
        </Chip>
      );
    }
    render(<Toggle />);
    const chip = screen.getByRole("button", { name: "Living" });
    expect(chip).toHaveAttribute("aria-pressed", "false");
    await userEvent.click(chip);
    expect(chip).toHaveAttribute("aria-pressed", "true");
  });
});

describe("Checkbox and Switch", () => {
  it("toggle with the keyboard and by tapping the label", async () => {
    render(
      <>
        <Checkbox label="I have permission" />
        <Switch label="Tell me when approved" />
      </>,
    );
    const box = screen.getByRole("checkbox", { name: "I have permission" });
    const toggle = screen.getByRole("switch", { name: "Tell me when approved" });
    await userEvent.click(screen.getByText("I have permission"));
    expect(box).toBeChecked();
    toggle.focus();
    await userEvent.keyboard(" ");
    expect(toggle).toBeChecked();
  });
});

describe("Dialog", () => {
  it("opens with a title, closes with Escape and gives focus back", async () => {
    render(
      <Dialog>
        <DialogTrigger asChild>
          <Button>Add a relative</Button>
        </DialogTrigger>
        <DialogContent title="Add a relative" closeLabel="Close">
          <p>Form goes here</p>
        </DialogContent>
      </Dialog>,
    );
    const trigger = screen.getByRole("button", { name: "Add a relative" });
    await userEvent.click(trigger);
    expect(screen.getByRole("dialog", { name: "Add a relative" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Close" })).toHaveFocus();
    await userEvent.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
  });
});

describe("accessibility", () => {
  it("has no axe violations across the components", async () => {
    const { container } = render(
      <main>
        <Button>Primary</Button>
        <Button variant="danger" disabled>
          Reject
        </Button>
        <IconButton label="Search">
          <Search aria-hidden />
        </IconButton>
        <Chip selected>Living</Chip>
        <Badge variant="success">Living</Badge>
        <Card>
          <p>Person name</p>
        </Card>
        <Field label="Full name" hint="As on official papers" required>
          <Input />
        </Field>
        <Checkbox label="I agree" />
        <Switch label="Notify me" defaultChecked />
      </main>,
    );
    expect(await axeViolations(container)).toEqual([]);
  });
});
