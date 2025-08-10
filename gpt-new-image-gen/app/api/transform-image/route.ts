import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(request: NextRequest) {
  try {
    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json(
        { error: "OpenAI API key not configured" },
        { status: 500 }
      );
    }

    const formData = await request.formData();
    const image = formData.get("image") as File;
    const prompt = formData.get("prompt") as string;

    if (!image || !prompt) {
      return NextResponse.json(
        { error: "Both image and prompt are required" },
        { status: 400 }
      );
    }

    // Validate image type and size
    if (!image.type.startsWith("image/")) {
      return NextResponse.json(
        { error: "Please upload a valid image file" },
        { status: 400 }
      );
    }

    if (image.size > 50 * 1024 * 1024) {
      // 50MB limit
      return NextResponse.json(
        { error: "Image file size must be less than 50MB" },
        { status: 400 }
      );
    }

    // Convert image file to the format needed for the API
    const bytes = await image.arrayBuffer();
    const imageFile = new File([bytes], image.name, { type: image.type });

    try {
      // Use gpt-image-1 to transform the image directly
      const response = await openai.images.edit({
        model: "gpt-image-1",
        image: imageFile,
        prompt: prompt,
        size: "1024x1024",
        quality: "high",
        output_format: "png",
        n: 1,
      });

      const generatedImage = response.data?.[0];

      if (!generatedImage) {
        throw new Error("No image generated");
      }

      // gpt-image-1 returns base64 encoded images
      const imageUrl = generatedImage.b64_json
        ? `data:image/png;base64,${generatedImage.b64_json}`
        : generatedImage.url;

      if (!imageUrl) {
        throw new Error("No image URL or data received");
      }

      return NextResponse.json({
        imageUrl: imageUrl,
        model: "gpt-image-1",
      });
    } catch (openaiError: any) {
      console.error("OpenAI API error:", openaiError);

      if (openaiError.code === "invalid_api_key") {
        return NextResponse.json(
          { error: "Invalid OpenAI API key" },
          { status: 401 }
        );
      }

      if (openaiError.code === "insufficient_quota") {
        return NextResponse.json(
          { error: "OpenAI API quota exceeded" },
          { status: 429 }
        );
      }

      if (openaiError.code === "content_policy_violation") {
        return NextResponse.json(
          { error: "Image or prompt violates content policy" },
          { status: 400 }
        );
      }

      return NextResponse.json(
        { error: `Image transformation failed: ${openaiError.message}` },
        { status: 500 }
      );
    }
  } catch (error) {
    console.error("API error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
