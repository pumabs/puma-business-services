"use client";

import { useEffect } from "react";
import { mountRedesign } from "./redesign-interactions";

export default function RedesignInteractions({
  page,
}: {
  page: "home" | "about" | "services" | "testimonials" | "updates" | "contact";
}) {
  useEffect(() => mountRedesign(page), [page]);
  return null;
}
