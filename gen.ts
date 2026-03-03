import { GoogleGenAI } from "@google/genai";
import fs from "fs";

async function generate() {
  // Use the API key from process.env
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.error("GEMINI_API_KEY is not set");
    return;
  }

  const ai = new GoogleGenAI({ apiKey });
  const model = "gemini-3.1-flash-image-preview";

  const prompt = "A professional, high-end studio product photograph of a Limorena Artisan Limeade bottle. The bottle is clear plastic with a black cap, filled with a vibrant yellow-orange limeade. The label features the 'Limorena' logo in a stylized black font, with a green lime illustration in the center and 'ta' buena!' text at the bottom. The background is a clean, minimalist white studio background with soft, professional lighting and a subtle shadow. 4k resolution, ecommerce style.";

  try {
    const response = await ai.models.generateContent({
      model,
      contents: {
        parts: [{ text: prompt }]
      },
      config: {
        imageConfig: {
          aspectRatio: "1:1",
          imageSize: "1K"
        }
      }
    });

    for (const part of response.candidates![0].content.parts) {
      if (part.inlineData) {
        fs.writeFileSync("src/assets/single-bottle.png", Buffer.from(part.inlineData.data, 'base64'));
        console.log("Generated professional bottle image");
      }
    }
  } catch (e) {
    console.error("Generation failed:", e);
  }
}

generate();
