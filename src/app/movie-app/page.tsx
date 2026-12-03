import { Metadata } from "next";
import MovieAppClient from "./MovieAppClient";

export const metadata: Metadata = {
  title: "Movie Recommendation AI | Suraj Kumar",
  description: "Enter a film title and an AI model finds details and similar films.",
};

export default function MovieAppPage() {
  return <MovieAppClient />;
}
