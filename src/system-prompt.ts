import { generateText } from "ai";
import { google } from "@ai-sdk/google";
import "dotenv/config";

const model = google("gemini-2.5-flash");

export const summarizeText = async (input: string) => {
  const { text } = await generateText({
    model,
    messages: [
      {
        role: "system",
        content: `You are a text summarizer.
          Summarize the text you receive.
          Be concise and clear.
          Return only the summary.
          Do not use the phrase "here is a summary".
          Highlight relevant phrases in bold.
          The summary should be at most two sentences long.
          `,
      },
      {
        role: "user",
        content: input,
      },
    ],
  });
  return text;
};
