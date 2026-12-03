import { Metadata } from "next";
import UsagePaceClient from "./UsagePaceClient";

export const metadata: Metadata = {
  title: "Usage Pace | Suraj Kumar",
  description:
    "A small tool that tracks weekly usage against an even pace and estimates what a session costs.",
};

export default function UsagePacePage() {
  return <UsagePaceClient />;
}
