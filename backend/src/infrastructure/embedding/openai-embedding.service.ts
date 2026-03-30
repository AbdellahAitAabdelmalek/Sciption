import { Injectable } from "@nestjs/common";
import OpenAI from "openai";
import { EmbeddingServicePort } from "@/features/candidates/ports/embedding.service.port";

@Injectable()
export class OpenAIEmbeddingService implements EmbeddingServicePort {
  private readonly client: OpenAI;

  constructor() {
    this.client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  }

  async embed(text: string): Promise<number[]> {
    const response = await this.client.embeddings.create({
      model: "text-embedding-3-small",
      input: text,
    });
    return response.data[0].embedding;
  }
}
