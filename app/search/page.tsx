import type { Metadata } from "next";
import { buildSearchIndex } from "@/lib/search-index";
import SearchView from "@/components/search/SearchView";

export const metadata: Metadata = {
  title: "Search",
  description: "Search certifications, modules, and lessons.",
};

export default async function SearchPage() {
  return <SearchView items={await buildSearchIndex()} />;
}
