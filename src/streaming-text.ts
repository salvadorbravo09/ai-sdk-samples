import { google } from "@ai-sdk/google";
import { streamText } from "ai";

import process from "process";
import "dotenv/config";

const model = google("gemini-2.5-flash");

export const answerMyQuestion = async (prompt: string) => {
  const { textStream } = streamText({
    model,
    prompt,
  });

  for await (const textPart of textStream) {
    process.stdout.write(textPart);
  }
};

async function main() {
  await answerMyQuestion("What is the color of the sun?");
}

main();
