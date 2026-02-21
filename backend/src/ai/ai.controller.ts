import { Controller, Get, Query } from "@nestjs/common";
import { AiService } from "./ai.service";

@Controller("ai")
export class AiController {

  constructor(private readonly aiService: AiService) {}

  @Get("query")
  async query(
    @Query("prompt") prompt: string,
    @Query("model") model: string
  ) {

    let result = "";

    switch (model) {

      case "groq":
        result = await this.aiService.queryGroq(prompt);
        break;

      case "aurora":
        result = await this.aiService.queryAurora(prompt);
        break;

      case "deepseek":
        result = await this.aiService.queryDeepSeek(prompt);
        break;

      case "mistral":
        result = await this.aiService.queryMistral(prompt);
        break;

      case "glm":
        result = await this.aiService.queryGLM(prompt);
        break;

      case "minimax":
        result = await this.aiService.queryMiniMax(prompt);
        break;

      case "gemini":
        result = await this.aiService.queryGemini(prompt);
        break;

      case "openai":
        result = await this.aiService.queryOpenAI(prompt);
        break;

      default:
        result = "Invalid model";
    }

    return { response: result };
  }

}
