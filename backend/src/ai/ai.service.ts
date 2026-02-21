import { Injectable } from "@nestjs/common";
import axios from "axios";
import OpenAI from "openai";

@Injectable()
export class AiService {

  private geminiKey = process.env.GEMINI_API_KEY;
  private openaiKey = process.env.OPENAI_API_KEY;
  private groqKey = process.env.GROQ_API_KEY;
  private openrouterKey = process.env.OPENROUTER_API_KEY;

  private openai = this.openaiKey
    ? new OpenAI({ apiKey: this.openaiKey })
    : null;


  format(text?: string | null): string {

    if (!text) return "No response";

    return text.trim();
  }


  /* ================= GROQ ================= */

  async queryGroq(prompt: string): Promise<string> {

    try {

      const res: any = await axios.post(
        "https://api.groq.com/openai/v1/chat/completions",
        {
          model: "llama-3.1-8b-instant",
          messages: [{ role: "user", content: prompt }],
          temperature: 0.7
        },
        {
          headers: {
            Authorization: `Bearer ${this.groqKey}`,
            "Content-Type": "application/json"
          }
        }
      );

      return this.format(res?.data?.choices?.[0]?.message?.content);

    } catch {

      return "Groq unavailable";
    }
  }


  /* ================= AURORA ================= */

  async queryAurora(prompt: string): Promise<string> {

    try {

      const res: any = await axios.post(
        "https://openrouter.ai/api/v1/chat/completions",
        {
          model: "openrouter/aurora-alpha",
          messages: [{ role: "user", content: prompt }],
          max_tokens: 500
        },
        {
          headers: {
            Authorization: `Bearer ${this.openrouterKey}`,
            "HTTP-Referer": "http://localhost:5173",
            "X-Title": "CompareAI"
          }
        }
      );

      return this.format(res?.data?.choices?.[0]?.message?.content);

    } catch {

      return "Aurora unavailable";
    }
  }


/* ================= DEEPSEEK FREE ================= */

async queryDeepSeek(prompt: string): Promise<string> {

  try {

    const res: any = await axios.post(

      "https://openrouter.ai/api/v1/chat/completions",

      {
        model: "deepseek/deepseek-r1-distill-llama-70b:free",

        messages: [
          {
            role: "user",
            content: prompt
          }
        ],

        max_tokens: 500

      },

      {
        headers: {
          Authorization: `Bearer ${this.openrouterKey}`,
          "Content-Type": "application/json",
          "HTTP-Referer": "http://localhost:5173",
          "X-Title": "CompareAI"
        }
      }

    );

    return this.format(
      res?.data?.choices?.[0]?.message?.content ?? ""
    );

  }
  catch (error: any) {

    console.log(
      "DeepSeek FULL ERROR:",
      error?.response?.data || error.message
    );

    return "DeepSeek unavailable";
  }
}



/* ================= MISTRAL FREE ================= */

async queryMistral(prompt: string): Promise<string> {

  try {

    const res: any = await axios.post(

      "https://openrouter.ai/api/v1/chat/completions",

      {
        model: "meta-llama/llama-3.1-8b-instruct:free",

        messages: [
          {
            role: "user",
            content: prompt
          }
        ],

        max_tokens: 500

      },

      {
        headers: {
          Authorization: `Bearer ${this.openrouterKey}`,
          "Content-Type": "application/json",
          "HTTP-Referer": "http://localhost:5173",
          "X-Title": "CompareAI"
        }
      }

    );

    return this.format(
      res?.data?.choices?.[0]?.message?.content ?? ""
    );

  }
  catch (error: any) {

    console.log(
      "Llama FREE FULL ERROR:",
      error?.response?.data || error.message
    );

    return "Llama FREE unavailable";
  }
}




  /* ================= EXISTING MODELS ================= */

  async queryGLM(prompt: string): Promise<string> {

    try {

      const res: any = await axios.post(
        "https://openrouter.ai/api/v1/chat/completions",
        {
          model: "z-ai/glm-5",
          messages: [{ role: "user", content: prompt }],
          max_tokens: 500
        },
        {
          headers: {
            Authorization: `Bearer ${this.openrouterKey}`
          }
        }
      );

      return this.format(res?.data?.choices?.[0]?.message?.content);

    } catch {

      return "GLM unavailable";
    }
  }


  async queryMiniMax(prompt: string): Promise<string> {

    try {

      const res: any = await axios.post(
        "https://openrouter.ai/api/v1/chat/completions",
        {
          model: "minimax/minimax-m2.5",
          messages: [{ role: "user", content: prompt }],
          max_tokens: 500
        },
        {
          headers: {
            Authorization: `Bearer ${this.openrouterKey}`
          }
        }
      );

      return this.format(res?.data?.choices?.[0]?.message?.content);

    } catch {

      return "MiniMax unavailable";
    }
  }


  async queryGemini(prompt: string): Promise<string> {
    return "Gemini quota limited";
  }


  async queryOpenAI(prompt: string): Promise<string> {
    return "OpenAI quota limited";
  }

}
