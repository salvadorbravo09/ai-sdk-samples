import { google } from "@ai-sdk/google";
import { generateText } from "ai";
import "dotenv/config";

const model = google("gemini-2.5-flash");

export const answerMyQuestion = async (prompt: string) => {
  const { text } = await generateText({
    model,
    prompt,
  });
  return text;
};

async function main() {
  const answer = await answerMyQuestion(
    "What is the chemical formula for dihydrogen monoxide?",
  );
  console.log(answer);
}

main();
