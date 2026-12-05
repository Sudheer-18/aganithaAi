import axios from "axios";
import type { PasteCreateResponse, PasteView } from "@/src/types/paste";

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "https://aganithaai.onrender.com/api",
});

export async function createPaste(payload: {
  content: string;
  expiresIn?: number;
  maxViews?: number;
}) {
  const response = await api.post<{ success: true; data: PasteCreateResponse }>("/pastes", payload);
  return response.data.data;
}

export async function getPaste(id: string) {
  const response = await api.get<{ success: true; data: PasteView }>(`/pastes/${id}`);
  return response.data.data;
}
