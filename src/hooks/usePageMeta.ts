import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import {
  DEFAULT_DESCRIPTION,
  DEFAULT_OG_IMAGE,
  DEFAULT_TITLE,
  SITE_URL,
} from "@/seo/constants";
import { absoluteUrl, getRouteMeta, type RouteMeta } from "@/seo/route-meta";

type PageMetaInput = Partial<RouteMeta> & {
  title?: string;
  noIndex?: boolean;
};

function upsertMeta(attr: "name" | "property", key: string, content: string) {
  let el = document.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function upsertLink(rel: string, href: string) {
  let el = document.querySelector(`link[rel="${rel}"]`) as HTMLLinkElement | null;
  if (!el) {
    el = document.createElement("link");
    el.rel = rel;
    document.head.appendChild(el);
  }
  el.href = href;
}

function applyMeta(meta: RouteMeta & { noIndex?: boolean }) {
  const title = meta.title;
  const description = meta.description;
  const image = meta.image ?? DEFAULT_OG_IMAGE;
  const url = absoluteUrl(meta.path);
  const type = meta.type ?? "website";

  document.title = title;
  upsertMeta("name", "description", description);
  upsertMeta("name", "robots", meta.noIndex ? "noindex, nofollow" : "index, follow");

  upsertMeta("property", "og:title", title);
  upsertMeta("property", "og:description", description);
  upsertMeta("property", "og:type", type);
  upsertMeta("property", "og:url", url);
  upsertMeta("property", "og:image", image);
  upsertMeta("property", "og:site_name", "COCOAM");
  upsertMeta("property", "og:locale", "fr_FR");

  upsertMeta("name", "twitter:card", "summary_large_image");
  upsertMeta("name", "twitter:title", title);
  upsertMeta("name", "twitter:description", description);
  upsertMeta("name", "twitter:image", image);

  upsertLink("canonical", url);
}

function resetMeta() {
  applyMeta({
    path: "/",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    image: DEFAULT_OG_IMAGE,
  });
}

export function usePageMeta(overrides?: PageMetaInput) {
  const { pathname } = useLocation();

  useEffect(() => {
    const base = getRouteMeta(pathname);
    applyMeta({
      ...base,
      ...overrides,
      path: pathname,
      title: overrides?.title ?? base.title,
      description: overrides?.description ?? base.description,
      image: overrides?.image
        ? overrides.image.startsWith("http")
          ? overrides.image
          : `${SITE_URL}${overrides.image}`
        : base.image,
    });

    return resetMeta;
  }, [pathname, overrides?.title, overrides?.description, overrides?.image, overrides?.noIndex]);
}

export default usePageMeta;
