import { z } from "zod";
import { publicProcedure, router } from "../_core/trpc";
import { savePortfolioPhoto, getPortfolioPhotoByType, getAllPortfolioPhotos, updatePortfolioPhoto, deletePortfolioPhoto } from "../db";
import { storagePut } from "../storage";

export const photosRouter = router({
  uploadPhoto: publicProcedure
    .input(
      z.object({
        photoType: z.enum(["profile", "college", "school", "project"]),
        projectIndex: z.number().optional(),
        imageData: z.string(),
        fileName: z.string(),
      })
    )
    .mutation(async ({ input }) => {
      try {
        // Convert base64 to buffer
        const buffer = Buffer.from(input.imageData.split(",")[1] || input.imageData, "base64");
        
        // Upload to S3
        const fileKey = `portfolio/${input.photoType}/${Date.now()}-${input.fileName}`;
        const { url } = await storagePut(fileKey, buffer, "image/jpeg");

        // Save to database
        await savePortfolioPhoto({
          photoType: input.photoType,
          projectIndex: input.projectIndex,
          imageUrl: url,
          fileName: input.fileName,
          mimeType: "image/jpeg",
        });

        return {
          success: true,
          url,
          message: "Photo uploaded successfully",
        };
      } catch (error) {
        console.error("Error uploading photo:", error);
        throw new Error("Failed to upload photo");
      }
    }),

  getPhoto: publicProcedure
    .input(
      z.object({
        photoType: z.enum(["profile", "college", "school", "project"]),
        projectIndex: z.number().optional(),
      })
    )
    .query(async ({ input }) => {
      try {
        const photo = await getPortfolioPhotoByType(input.photoType, input.projectIndex);
        return photo || null;
      } catch (error) {
        console.error("Error fetching photo:", error);
        return null;
      }
    }),

  getAllPhotos: publicProcedure.query(async () => {
    try {
      const photos = await getAllPortfolioPhotos();
      return photos;
    } catch (error) {
      console.error("Error fetching photos:", error);
      return [];
    }
  }),

  updatePhoto: publicProcedure
    .input(
      z.object({
        id: z.number(),
        imageData: z.string().optional(),
        fileName: z.string().optional(),
      })
    )
    .mutation(async ({ input }) => {
      try {
        const updateData: any = {};

        if (input.imageData) {
          const buffer = Buffer.from(input.imageData.split(",")[1] || input.imageData, "base64");
          const fileKey = `portfolio/updated/${Date.now()}-${input.fileName || "photo"}`;
          const { url } = await storagePut(fileKey, buffer, "image/jpeg");
          updateData.imageUrl = url;
        }

        if (input.fileName) {
          updateData.fileName = input.fileName;
        }

        await updatePortfolioPhoto(input.id, updateData);

        return {
          success: true,
          message: "Photo updated successfully",
        };
      } catch (error) {
        console.error("Error updating photo:", error);
        throw new Error("Failed to update photo");
      }
    }),

  deletePhoto: publicProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input }) => {
      try {
        await deletePortfolioPhoto(input.id);
        return {
          success: true,
          message: "Photo deleted successfully",
        };
      } catch (error) {
        console.error("Error deleting photo:", error);
        throw new Error("Failed to delete photo");
      }
    }),
});
