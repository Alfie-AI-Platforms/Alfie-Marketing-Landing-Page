import ProjectPage from "@/components/alfie-platform/ProjectPage";
import { enterpriseFinance } from "./SolutionPages";
import { assistant } from "./ProductPages";

/* Sample pages for comparing the Harvey treatment before switching
   each live page. Insurance and Intelligence have switched, so the
   current samples are the next pair: Sample 1 is Enterprise
   Finance, Sample 2 is Assistant. Same content, imagery and
   traces as the live pages; only the design language changes. */

export function Sample1Page() {
  return <ProjectPage data={enterpriseFinance} />;
}

export function Sample2Page() {
  return <ProjectPage data={assistant} />;
}
