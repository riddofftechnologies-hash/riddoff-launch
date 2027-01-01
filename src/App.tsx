import { useEffect, useState } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { Academy, Course, Masterclass } from "./site/Academy";
import { Contact } from "./site/Contact";
import { Home } from "./site/Home";
import { Footer, Header, Menu } from "./site/Navigation";
import {
  Services,
  Service,
  Projects,
  Study,
  Industries,
  Sector,
  Platforms,
  Solutions,
  Company,
  Jobs,
  ResponsiveLab,
} from "./site/Portfolio";
import { Products, Product, ModulePage } from "./site/Products";
import { normalPath, pageAt, redirects, type SitePage } from "./site/routes";
import { Intro, PageLink, Related } from "./site/shared";
import { useMotion, usePage } from "./site/useSite";

function Content({
  page,
  motion,
  onSearch,
}: {
  page: SitePage;
  motion: ReturnType<typeof useMotion>;
  onSearch: () => void;
}) {
  const { id, group } = page;
  switch (id) {
    case "home":
      return <Home {...motion} />;
    case "products":
      return <Products />;
    case "services":
      return <Services />;
    case "work":
      return <Projects />;
    case "solutions":
      return <Solutions />;
    case "industries":
      return <Industries />;
    case "platforms":
      return <Platforms />;
    case "company":
      return <Company />;
    case "jobs":
      return <Jobs />;
    case "contact":
      return <Contact />;
    case "academy":
      return <Academy />;
    case "masterclass":
      return <Masterclass />;
    case "engine":
      return <ResponsiveLab />;
  }
  switch (group) {
    case "Products":
      return <Product id={id} />;
    case "RABOS modules":
      return <ModulePage id={id} />;
    case "Services":
      return <Service id={id} />;
    case "Projects":
      return <Study id={id} />;
    case "Industries":
      return <Sector id={id} />;
    case "Academy":
      return <Course id={id} />;
    default:
      return (
        <>
          <Intro
            label="404 / Page not found"
            title={
              <>
                Where to <em>next?</em>
              </>
            }
            description="We couldn’t find that page. Search for a product, service or course, or go back to the homepage."
            actions={
              <>
                <PageLink id="home" className="btn dark">
                  Back home
                </PageLink>
                <button className="quiet" onClick={onSearch}>
                  Search the site
                </button>
              </>
            }
          />
          <Related ids={["products", "services", "work", "academy"]} />
        </>
      );
  }
}

export default function App() {
  const location = useLocation();
  const page = pageAt(location.pathname);
  const redirect = redirects[normalPath(location.pathname)];
  const motion = useMotion();
  const [panel, setPanel] = useState<"menu" | "search" | null>(null);
  useEffect(() => setPanel(null), [location]);
  usePage(page, motion.paused);
  if (redirect)
    return (
      <Navigate
        replace
        to={{
          pathname: redirect,
          search: location.search,
          hash: location.hash,
        }}
      />
    );
  return (
    <>
      <Header page={page} onOpen={() => setPanel("menu")} />
      <main id="main" tabIndex={-1}>
        <Content
          key={page.id}
          page={page}
          motion={motion}
          onSearch={() => setPanel("search")}
        />
      </main>
      <Footer page={page} />
      {panel && (
        <Menu searching={panel === "search"} onClose={() => setPanel(null)} />
      )}
    </>
  );
}
