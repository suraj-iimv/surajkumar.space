import { Metadata } from "next";
import CountryCapitalClient from "./CountryCapitalClient";

export const metadata: Metadata = {
  title: "Country Capital AI | Suraj Kumar",
  description: "Type a country and an AI model returns its capital. A small demo of a web page talking to a Python API.",
};

export default function CountryCapitalPage() {
  return <CountryCapitalClient />;
}
