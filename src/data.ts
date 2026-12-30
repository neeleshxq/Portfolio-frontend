import { Code2, BrainCircuit, Database } from "lucide-react";
import { PROJECT_CATEGORIES } from "./types";
import type { Filter, NavItem, Project, Skill } from "./types";

export const projects: Project[] = [
  {
    no: "01", category: "AI / DATA", title: "Agentic ERP Analyst",
    description: "Ask ERP data questions in plain English — a Gemini agent writes safe SQL on DuckDB, flags invoice/PO anomalies, and proposes fixes a human approves.",
    tags: ["Gemini", "Text-to-SQL", "DuckDB", "Streamlit"],
    outcome: "20/20 benchmark · Human-in-the-loop approvals · Full audit trail",
    link: "https://github.com/neeleshxq/agentic-erp-analyst",
    live: "https://askerp.streamlit.app/"
  },
  {
    no: "02", category: "GENERATIVE AI", title: "Stable Diffusion Video Generation",
    description: "A modular text-to-video pipeline using diffusion transformers and VAE-based latent representations, with spatial-temporal attention.",
    tags: ["PyTorch", "Diffusion Models", "VAE", "Transformers"],
    outcome: "25% improvement in temporal consistency (as reported in project evaluation)",
    link: "https://github.com/neeleshxq/MNIST-diffusion-pipeline"
  },
  {
    no: "03", category: "COMPUTER VISION", title: "FlakeScope – Optical Microscopy Images Segmenter",
    description: "An image analysis tool for automatically segmenting MoS₂ flakes and substrate regions from optical microscopy images using intensity-based segmentation.",
    tags: ["Python", "OpenCV", "Image Processing", "Computer Vision"],
    outcome: "Automated region segmentation · Connected-component labeling · Mean intensity and Weber contrast analysis",
    link: "https://github.com/neeleshxq/FlakeScope"
  },
  {
    no: "04", category: "RECOMMENDER SYSTEMS", title: "Hybrid Movie Recommendation System",
    description: "A personalized Top-K recommender combining collaborative filtering, TF-IDF content features and a LightGBM ranking model.",
    tags: ["Python", "TF-IDF", "LightGBM", "Learning-to-Rank"],
    outcome: "Evaluated with temporal Precision@K, Recall@K and NDCG@K",
    link: "https://github.com/neeleshxq/hybrid-movie-recommender"
  },
  {
    no: "05", category: "MACHINE LEARNING", title: "Retail Sales Analytics & Forecasting",
    description: "An end-to-end Walmart store-level sales forecasting pipeline using lag features, rolling windows and an LSTM model.",
    tags: ["TensorFlow", "LSTM", "Time Series", "Pandas"],
    outcome: "WAPE 12.70% · R² 0.9733 · RMSE 3572.45",
    link: "https://github.com/neeleshxq/Walmart_Sales_Analytics_Forecasting"
  }
];

export const skills: Skill[] = [
  { icon: Code2, title: "Programming", items: "Python · C++ · SQL · JavaScript · TypeScript · React" },
  { icon: BrainCircuit, title: "AI & Machine Learning", items: "PyTorch · TensorFlow · Scikit-learn · LLMs · Transformers · RAG · LightGBM" },
  { icon: Database, title: "Data & Backend", items: "PostgreSQL · Pandas · NumPy · FastAPI · Streamlit · Webhooks · n8n" }
];

export const navItems: NavItem[] = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Product", href: "/product" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" }
];

/** Filter buttons: "ALL" first, then each category in the same order as before. */
export const filterOptions: Filter[] = ["ALL", ...PROJECT_CATEGORIES];
