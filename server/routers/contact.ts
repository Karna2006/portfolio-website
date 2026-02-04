import { z } from "zod";
import { publicProcedure, router } from "../_core/trpc";
import { notifyOwner } from "../_core/notification";

export const contactRouter = router({
  sendMessage: publicProcedure
    .input(
      z.object({
        name: z.string().min(1, "Name is required"),
        email: z.string().email("Invalid email address"),
        subject: z.string().min(1, "Subject is required"),
        message: z.string().min(10, "Message must be at least 10 characters"),
      })
    )
    .mutation(async ({ input }) => {
      try {
        // Send notification to owner
        const success = await notifyOwner({
          title: `New Portfolio Message from ${input.name}`,
          content: `Email: ${input.email}\nSubject: ${input.subject}\n\nMessage:\n${input.message}`,
        });

        if (!success) {
          throw new Error("Failed to send notification");
        }

        return {
          success: true,
          message: "Your message has been sent successfully!",
        };
      } catch (error) {
        console.error("Error sending contact message:", error);
        throw new Error("Failed to send message. Please try again later.");
      }
    }),
});
