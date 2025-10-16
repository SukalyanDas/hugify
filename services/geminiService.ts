
import { GoogleGenAI, Modality } from "@google/genai";
import { ImageFile } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable is not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });
const model = 'gemini-2.5-flash-image';

export const generateHugImage = async (imageOne: ImageFile, imageTwo: ImageFile): Promise<string> => {
  const prompt = `Analyze the people in the two provided images. Create a new, photorealistic image where these two individuals are hugging each other affectionately and naturally. The interaction should look seamless and realistic. Ensure the final image has a clean, smooth, soft white background and is rendered with natural, flattering lighting. The final output should be a single, cohesive image.`;

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: {
        parts: [
          {
            inlineData: {
              data: imageOne.base64,
              mimeType: imageOne.mimeType,
            },
          },
          {
            inlineData: {
              data: imageTwo.base64,
              mimeType: imageTwo.mimeType,
            },
          },
          {
            text: prompt,
          },
        ],
      },
      config: {
          responseModalities: [Modality.IMAGE],
      },
    });

    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData) {
        return part.inlineData.data; // This is the base64 string
      }
    }

    throw new Error("No image was generated in the API response.");

  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to generate image. Please try again.");
  }
};
