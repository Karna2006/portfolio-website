import { describe, expect, it, vi } from "vitest";
import { appRouter } from "../routers";
import type { TrpcContext } from "../_core/context";

// Mock the notifyOwner function
vi.mock("../_core/notification", () => ({
  notifyOwner: vi.fn(async () => true),
}));

function createPublicContext(): TrpcContext {
  return {
    user: null,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {} as TrpcContext["res"],
  };
}

describe("contact.sendMessage", () => {
  it("sends a message successfully with valid input", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.contact.sendMessage({
      name: "John Doe",
      email: "john@example.com",
      subject: "Project Inquiry",
      message: "I'm interested in discussing a project opportunity with you.",
    });

    expect(result).toEqual({
      success: true,
      message: "Your message has been sent successfully!",
    });
  });

  it("rejects message with empty name", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    await expect(
      caller.contact.sendMessage({
        name: "",
        email: "john@example.com",
        subject: "Project Inquiry",
        message: "I'm interested in discussing a project opportunity with you.",
      })
    ).rejects.toThrow("Name is required");
  });

  it("rejects message with invalid email", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    await expect(
      caller.contact.sendMessage({
        name: "John Doe",
        email: "invalid-email",
        subject: "Project Inquiry",
        message: "I'm interested in discussing a project opportunity with you.",
      })
    ).rejects.toThrow("Invalid email address");
  });

  it("rejects message with empty subject", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    await expect(
      caller.contact.sendMessage({
        name: "John Doe",
        email: "john@example.com",
        subject: "",
        message: "I'm interested in discussing a project opportunity with you.",
      })
    ).rejects.toThrow("Subject is required");
  });

  it("rejects message with short message", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    await expect(
      caller.contact.sendMessage({
        name: "John Doe",
        email: "john@example.com",
        subject: "Project Inquiry",
        message: "Short",
      })
    ).rejects.toThrow("Message must be at least 10 characters");
  });

  it("accepts message with exactly 10 characters", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.contact.sendMessage({
      name: "John Doe",
      email: "john@example.com",
      subject: "Project Inquiry",
      message: "1234567890",
    });

    expect(result.success).toBe(true);
  });
});
