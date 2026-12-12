import { createElement, type ReactNode } from "react";
import type { RenderFunctionInput } from "astro-takumi";

const h = createElement as (...args: any[]) => ReactNode;

export async function renderOpenGraphImage({
  title,
  description,
  pathname,
}: RenderFunctionInput): Promise<ReactNode> {
  const isHome = pathname.replaceAll("/", "") === "";
  const displayTitle = isHome ? "Hey, I’m Vikas Kapadiya" : title.replace(/ \| Vikas Kapadiya$/, "");
  const summary =
    description && description.length > 130
      ? `${description.slice(0, 130).replace(/\s+\S*$/, "")}…`
      : description;
  const titleSize = displayTitle.length > 48 ? "text-[54px]" : "text-[70px]";

  return h(
    "div",
    {
      tw: "h-full w-full flex items-center bg-[#fdfcf5] text-[#133a35] pl-[64px]",
      style: { fontFamily: "Hanken Grotesk" },
    },
    h(
      "div",
      { tw: "flex flex-col justify-between w-[610px] h-full py-[60px]" },
      h(
        "div",
        {
          tw: "text-[28px] font-extrabold tracking-[-0.035em]",
          style: { fontFamily: "Bricolage Grotesque" },
        },
        "kapadiya.net",
      ),
      h(
        "div",
        { tw: "flex flex-col" },
        h(
          "h1",
          {
            tw: `${titleSize} leading-[1.02] font-extrabold tracking-[-0.04em] m-0`,
            style: { fontFamily: "Bricolage Grotesque" },
          },
          displayTitle,
          isHome && h("span", { tw: "text-[#ef6324]" }, "."),
        ),
        h("p", { tw: "text-[25px] leading-[1.35] text-[#4b675b] mt-6 mb-0" }, summary),
      ),
      h("div", { tw: "text-[22px] text-[#4b675b]" }, "Vikas Kapadiya, AI engineer"),
    ),
    h("img", {
      src: "desk-studio",
      width: 500,
      height: 500,
      style: { marginLeft: 16, mixBlendMode: "multiply" },
    }),
  );
}
