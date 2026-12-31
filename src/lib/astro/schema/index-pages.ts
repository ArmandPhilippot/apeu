import { z } from "astro/zod";
import { defineCollection } from "astro:content";
import { globLoader } from "../loaders";
import { contentsBaseSchema, i18nSchema } from "./partials";

export const indexPages = defineCollection({
  loader: globLoader("index.pages"),
  schema: ({ image }) =>
    contentsBaseSchema(image)
      .extend({
        i18n: i18nSchema("index.pages").optional(),
        minCardSize: z.string().optional(),
      })
      .transform(
        ({ isDraft, publishedOn, updatedOn = publishedOn, ...page }) => {
          return {
            ...page,
            meta: {
              isDraft,
              publishedOn,
              updatedOn,
            },
          };
        }
      ),
});
