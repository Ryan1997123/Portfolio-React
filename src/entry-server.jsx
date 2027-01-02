import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router";
import { AppRoutes } from "./App";
import { AboutPage } from "./pages/redesign-pages";
import { ProjectCaseStudyPage } from "./pages/project-case-study-page";
import { PhotographyPage } from "./pages/photography-page";

export {
  getPageMetadata,
  getStructuredData,
  SEO_ROUTES,
} from "./seo";

export function render(pathname) {
  return renderToString(
    <StaticRouter location={pathname}>
      <AppRoutes
        AboutPageComponent={AboutPage}
            CaseStudyPageComponent={ProjectCaseStudyPage}
        PhotographyPageComponent={PhotographyPage}
      />
    </StaticRouter>,
  );
}