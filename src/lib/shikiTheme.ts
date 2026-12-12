import type { ThemeRegistrationRaw } from "shiki";

/** Desk syntax palette: light text on the site's ink green. */
export const deskShikiTheme: ThemeRegistrationRaw = {
  name: "kapadiya-desk",
  type: "dark",
  colors: {
    "editor.background": "#133a35",
    "editor.foreground": "#f4f1e4",
  },
  settings: [
    {
      settings: {
        background: "#133a35",
        foreground: "#f4f1e4",
      },
    },
    {
      scope: ["comment", "punctuation.definition.comment"],
      settings: { foreground: "#a9c2b7", fontStyle: "italic" },
    },
    {
      scope: ["string", "string.quoted", "string.template"],
      settings: { foreground: "#bfe29a" },
    },
    {
      scope: ["constant.numeric", "constant.language", "constant.character"],
      settings: { foreground: "#ffde6c" },
    },
    {
      scope: ["keyword", "storage", "storage.type", "storage.modifier"],
      settings: { foreground: "#ffa07a" },
    },
    {
      scope: ["entity.name.function", "support.function", "meta.function-call"],
      settings: { foreground: "#8fdde0" },
    },
    {
      scope: ["entity.name.type", "entity.name.class", "support.type", "support.class"],
      settings: { foreground: "#b3cdff" },
    },
    {
      scope: ["variable.parameter", "meta.parameters variable"],
      settings: { foreground: "#f5b8d2" },
    },
    {
      scope: ["variable", "variable.other", "identifier"],
      settings: { foreground: "#f4f1e4" },
    },
    {
      scope: [
        "entity.other.attribute-name",
        "support.type.property-name",
        "meta.object-literal.key",
      ],
      settings: { foreground: "#ffc68a" },
    },
    {
      scope: ["punctuation", "meta.brace", "meta.delimiter"],
      settings: { foreground: "#c6d4ca" },
    },
    {
      scope: ["invalid", "invalid.illegal"],
      settings: { foreground: "#133a35", background: "#ffa07a" },
    },
  ],
};
