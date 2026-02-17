import { action, mutation, query } from "./_generated/server";
import { v } from "convex/values";
import { generateText, tool } from "ai";
import { google } from "@ai-sdk/google";
import { anthropic } from "@ai-sdk/anthropic";
import { z } from "zod";

export const list = query({
  args: {},
  handler: (ctx) => {
    return ctx.db.query("todos").collect();
  },
});

export const transcribe = action({
  args: {
    audio: v.string(),
    mimeType: v.string(),
  },
  handler: async (ctx, { audio, mimeType }) => {
    const { text } = await generateText({
      model: google("gemini-2.0-flash"),
      messages: [
        {
          role: "user",
          content: [
            { type: "file", data: audio, mediaType: mimeType },
            { type: "text", text: "Transcribe this audio exactly as spoken" },
          ],
        },
      ],
    });

    const result = await generateText({
      model: anthropic("claude-sonnet-4-20250514"),
      prompt: text,
      tools: {
        createProject: tool({
          description:
            "Create a new project with a name and optional initial todos",
          inputSchema: z.object({
            fileName: z
              .string()
              .describe("from text project file name goes here"),
            addTodos: z
              .array(z.string())
              .describe("list of todos to add")
              .optional(),
            removeTodos: z
              .array(z.string())
              .describe("list of todos to remove")
              .optional(),
          }),
        }),
      },
    });
  },
});
