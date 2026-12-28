import z from "zod";

export const createVideoSchema = z.object({
  title: z
    .string("Title is required")
    .trim()
    .min(5, "Title must be at least 5 characters")
    .max(1000, "Title cannot exceed 1000 characters"),

  description: z
    .string("Description is required")
    .trim()
    .min(15, "Description must be at least 15 characters"),

  videoUrl: z.httpUrl({ normalize: true, error: "Video URL is required." }),
  thumbnailurl: z.httpUrl({
    normalize: true,
    error: "Thumbail URL is required.",
  }),
  controls: z.boolean().default(true),
  transformation: z.object({
    height: z.number().default(1920),
    width: z.number().default(1080),
    quality: z.number().default(100),
  }),
});

export type createVideoInput = z.infer<typeof createVideoSchema>;
