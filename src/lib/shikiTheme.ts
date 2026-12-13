import type { ThemeRegistrationRaw } from "shiki";

/** Frames syntax palette: light text on the site surface color. */
export const framesShikiTheme: ThemeRegistrationRaw = {
  name: "kapadiya-frames",
  type: "dark",
  colors: {
    "editor.background": "#1b1e23",
    "editor.foreground": "#f3f5fa",
  },
  settings: [
    {
      settings: {
        background: "#1b1e23",
        foreground: "#f3f5fa",
      },
    },
    {
      scope: ["comment", "punctuation.definition.comment"],
      settings: { foreground: "#9aa3b2", fontStyle: "italic" },
    },
    {
      scope: ["string", "string.quoted", "string.template"],
      settings: { foreground: "#9fd8c9" },
    },
    {
      scope: ["constant.numeric", "constant.language", "constant.character"],
      settings: { foreground: "#c6bbfa" },
    },
    {
      scope: ["keyword", "storage", "storage.type", "storage.modifier"],
      settings: { foreground: "#a5c8ff" },
    },
    {
      scope: ["entity.name.function", "support.function", "meta.function-call"],
      settings: { foreground: "#8fe3e0" },
    },
    {
      scope: ["entity.name.type", "entity.name.class", "support.type", "support.class"],
      settings: { foreground: "#b3cdff" },
    },
    {
      scope: ["variable.parameter", "meta.parameters variable"],
      settings: { foreground: "#d9b8ec" },
    },
    {
      scope: ["variable", "variable.other", "identifier"],
      settings: { foreground: "#f3f5fa" },
    },
    {
      scope: [
        "entity.other.attribute-name",
        "support.type.property-name",
        "meta.object-literal.key",
      ],
      settings: { foreground: "#a8dcb5" },
    },
    {
      scope: ["punctuation", "meta.brace", "meta.delimiter"],
      settings: { foreground: "#adb5c3" },
    },
    {
      scope: ["invalid", "invalid.illegal"],
      settings: { foreground: "#101215", background: "#c6bbfa" },
    },
  ],
};
