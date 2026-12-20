"use client";

import { useState } from "react";
import Articles from "./Articles";
import type { Feed, Filter } from "./data";
import ResourcesHero from "./ResourcesHero";

// The topic cards in the hero and the pills share one filter.
export default function Resources({ feed }: { feed: Feed }) {
  const [filter, setFilter] = useState<Filter>("All");
  return (
    <>
      <ResourcesHero pick={setFilter} />
      <Articles feed={feed} filter={filter} setFilter={setFilter} />
    </>
  );
}
