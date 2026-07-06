import fs from "fs";
import path from "path";
import { FlashcardDeck, Deck } from "@/components/FlashcardDeck";

export default async function Home() {
  // Read all JSON files from the data/mcqs directory
  const dataDir = path.join(process.cwd(), "../data/mcqs");
  let decks: Deck[] = [];

  try {
    const files = fs.readdirSync(dataDir);
    
    for (const file of files) {
      if (file.endsWith(".json")) {
        const filePath = path.join(dataDir, file);
        const fileContent = fs.readFileSync(filePath, "utf-8");
        const mcqs = JSON.parse(fileContent);
        
        // Extract a clean name, e.g. "day01_1.json" -> "Day 01 1"
        const name = file
          .replace(".json", "")
          .replace(/-/g, " ")
          .replace(/_/g, " ")
          // Capitalize first letter of words if needed
          .replace(/\b\w/g, l => l.toUpperCase());

        decks.push({
          name,
          mcqs,
        });
      }
    }
  } catch (error) {
    console.error("Error reading MCQs:", error);
  }

  // Sort decks alphabetically or numerically
  decks.sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }));

  if (decks.length === 0) {
    return (
      <div className="flex h-[100dvh] items-center justify-center">
        <h1 className="text-2xl text-white/50 font-mono">No flashcard decks found.</h1>
      </div>
    );
  }

  return (
    <main className="min-h-[100dvh] flex flex-col items-center">
      <FlashcardDeck decks={decks} />
    </main>
  );
}
