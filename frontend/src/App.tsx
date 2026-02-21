import { useState } from "react";
import type { CSSProperties } from "react";
import "./App.css";


/* ================= TYPES ================= */

type ModelKey =
  | "groq"
  | "aurora"
  | "glm"
  | "minimax"
  | "gemini"
  | "openai";

type ResponsesType = Record<ModelKey, string>;
type LoadingType = Record<ModelKey, boolean>;

type Model = {
  key: ModelKey;
  label: string;
};


/* ================= MODELS ================= */

const primaryModels: Model[] = [
  { key: "groq", label: "Groq ⚡" },
  { key: "aurora", label: "Aurora Alpha" },
  { key: "glm", label: "GLM-5" },
  { key: "minimax", label: "MiniMax M2.5" }
];

const secondaryModels: Model[] = [
  { key: "gemini", label: "Gemini" },
  { key: "openai", label: "OpenAI" }
];


/* ================= TYPING ================= */

function TypingIndicator() {

  const style: CSSProperties = {
    fontWeight: "bold"
  };

  return (
    <div style={style}>
      Typing<span className="dots"></span>
    </div>
  );
}


/* ================= COMPONENT ================= */

export default function App() {

  const [prompt, setPrompt] = useState("");

  const [hasSearched, setHasSearched] = useState(false);

  const [responses, setResponses] = useState<ResponsesType>({
    groq: "",
    aurora: "",
    glm: "",
    minimax: "",
    gemini: "",
    openai: ""
  });

  const [loading, setLoading] = useState<LoadingType>({
    groq: false,
    aurora: false,
    glm: false,
    minimax: false,
    gemini: false,
    openai: false
  });


  /* ================= FETCH ================= */

  const fetchModel = async (model: ModelKey) => {

    setLoading(prev => ({
      ...prev,
      [model]: true
    }));

    try {

      const res = await fetch(
        `http://localhost:3000/ai/query?prompt=${encodeURIComponent(prompt)}&model=${model}`
      );

      const data = await res.json();

      setResponses(prev => ({
        ...prev,
        [model]: data.response || "No response"
      }));

    }
    catch {

      setResponses(prev => ({
        ...prev,
        [model]: "Unavailable"
      }));

    }
    finally {

      setLoading(prev => ({
        ...prev,
        [model]: false
      }));

    }

  };


  /* ================= SEARCH ================= */

  const search = () => {

    if (!prompt.trim()) return;

    setHasSearched(true);

    [...primaryModels, ...secondaryModels].forEach(model =>
      fetchModel(model.key)
    );

  };


  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {

    if (e.key === "Enter")
      search();

  };


  /* ================= DYNAMIC SIZES ================= */

  const CARD_WIDTH = 360;

  const CARD_HEIGHT = hasSearched ? 540 : 360;


  /* ================= STYLES ================= */

  const styles: Record<string, CSSProperties> = {

    page: {
      minHeight: "100vh",
      background: "#0b1730",
      color: "white",
      padding: "30px"
    },

    title: {
      fontSize: "42px",
      marginBottom: "20px"
    },

    searchContainer: {
      display: "flex"
    },

    searchRow: {
      display: "flex",
      gap: "10px",
      marginBottom: "30px",
      maxWidth: "880px",
      width: "100%"
    },

    input: {
      flex: 1,
      padding: "14px",
      borderRadius: "8px",
      border: "none",
      fontSize: "16px"
    },

    button: {
      padding: "14px 24px",
      borderRadius: "8px",
      border: "none",
      background: "#3b82f6",
      color: "white",
      cursor: "pointer"
    },

    sectionTitle: {
      marginBottom: "10px",
      marginTop: "10px",
      opacity: 0.7
    },

    row: {
      display: "flex",
      gap: "16px"
    },

    card: {

      width: CARD_WIDTH,

      height: CARD_HEIGHT,

      background: "#132043",

      padding: "16px",

      borderRadius: "12px",

      display: "flex",

      flexDirection: "column",

      transition: "height 0.3s ease"

    },

    cardSecondary: {

      width: CARD_WIDTH,

      height: CARD_HEIGHT,

      background: "#1f2937",

      padding: "16px",

      borderRadius: "12px",

      display: "flex",

      flexDirection: "column",

      opacity: 0.9,

      transition: "height 0.3s ease"

    },

    cardTitle: {

      fontWeight: "bold",

      marginBottom: "10px"

    },

    responseBox: {

      flex: 1,

      overflowY: "auto",

      background: "#0f1b38",

      padding: "12px",

      borderRadius: "8px",

      whiteSpace: "pre-wrap"

    }

  };


  /* ================= UI ================= */

  return (

    <div style={styles.page}>

      <h1 style={styles.title}>CompareAI</h1>


      <div style={styles.searchContainer}>

        <div style={styles.searchRow}>

          <input
            style={styles.input}
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask anything..."
          />

          <button style={styles.button} onClick={search}>
            Compare
          </button>

        </div>

      </div>


      <div style={styles.sectionTitle}>Primary Models</div>

      <div style={styles.row}>

        {primaryModels.map(model => (

          <div key={model.key} style={styles.card}>

            <div style={styles.cardTitle}>{model.label}</div>

            <div style={styles.responseBox}>

              {loading[model.key]
                ? <TypingIndicator />
                : responses[model.key] || "Ready"}

            </div>

          </div>

        ))}

      </div>


      <div style={styles.sectionTitle}>Additional Models</div>

      <div style={styles.row}>

        {secondaryModels.map(model => (

          <div key={model.key} style={styles.cardSecondary}>

            <div style={styles.cardTitle}>{model.label}</div>

            <div style={styles.responseBox}>

              {loading[model.key]
                ? <TypingIndicator />
                : responses[model.key] || "Ready"}

            </div>

          </div>

        ))}

      </div>

    </div>

  );

}
