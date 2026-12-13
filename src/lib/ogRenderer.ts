import { createElement, type ReactNode } from "react";
import type { RenderFunctionInput } from "astro-takumi";

const h = createElement as (...args: any[]) => ReactNode;

const bracket = (side: "left" | "right") =>
  h("div", {
    style: {
      width: 22,
      height: 96,
      borderStyle: "solid",
      borderColor: "#c6bbfa",
      borderWidth: side === "left" ? "5px 0 5px 5px" : "5px 5px 5px 0",
    },
  });

const homeTitle = [
  h("div", {}, "I’m building"),
  h(
    "div",
    { style: { display: "flex", alignItems: "center", marginLeft: -14 } },
    bracket("left"),
    h("div", { style: { padding: "0 4px" } }, "Sloosh"),
    bracket("right"),
  ),
];

export async function renderOpenGraphImage({
  title,
  description,
  pathname,
}: RenderFunctionInput): Promise<ReactNode> {
  const isHome = pathname.replaceAll("/", "") === "";
  const displayTitle = title.replace(/ \| Vikas Kapadiya$/, "");
  const summary =
    description && description.length > 130
      ? `${description.slice(0, 130).replace(/\s+\S*$/, "").replace(/[.,:;]+$/, "")}…`
      : description;
  const titleSize = isHome
    ? "text-[92px]"
    : displayTitle.length > 48
      ? "text-[54px]"
      : "text-[70px]";

  return h(
    "div",
    {
      tw: "h-full w-full flex items-center justify-between bg-[#101215] text-[#f3f5fa] px-[64px]",
      style: { fontFamily: "Spline Sans" },
    },
    h(
      "div",
      { tw: "flex flex-col justify-between w-[690px] h-full py-[60px]" },
      h(
        "div",
        {
          tw: "text-[28px] font-semibold tracking-[-0.025em]",
          style: { fontFamily: "Anybody" },
        },
        "kapadiya.net",
      ),
      h(
        "div",
        { tw: "flex flex-col" },
        h(
          "h1",
          {
            tw: `${titleSize} leading-[1.05] font-semibold tracking-[-0.04em] m-0 flex flex-col`,
            style: { fontFamily: "Anybody" },
          },
          ...(isHome ? homeTitle : [displayTitle]),
        ),
        h("p", { tw: "text-[25px] leading-[1.35] text-[#adb5c3] mt-6 mb-0" }, summary),
      ),
      h("div", { tw: "text-[22px] text-[#adb5c3]" }, "Vikas Kapadiya, AI engineer"),
    ),
    h("img", { src: "frames-mark", width: 320, height: 320 }),
  );
}
