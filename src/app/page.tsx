import type { Metadata } from "next";
import ClientComponentHome from "./components/clientcomponenthome";
import esMessages from "../../messages/es.json";
import { getMsg } from "@/app/lib/i18n-utils";

export const metadata: Metadata = {
  title: getMsg(esMessages, "HomePage.metadataTitle"),
  description: getMsg(esMessages, "HomePage.metadataDescription"),
};

export default function HomePage() {
  return <ClientComponentHome />;
}
