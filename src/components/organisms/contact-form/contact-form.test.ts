import { experimental_AstroContainer as AstroContainer } from "astro/container";
import type { ComponentProps } from "astro/types";
import { beforeEach, describe, expect, it } from "vitest";
import { useI18n } from "../../../services/i18n";
import { CONFIG } from "../../../utils/constants";
import ContactForm from "./contact-form.astro";

describe("ContactForm", () => {
  type LocalTestContext = {
    container: AstroContainer;
  };

  beforeEach<LocalTestContext>(async (context) => {
    context.container = await AstroContainer.create();
  });

  it<LocalTestContext>("renders a contact form", async ({ container }) => {
    /* eslint-disable-next-line @typescript-eslint/no-magic-numbers -- Self-explanatory. */
    expect.assertions(5);

    const { translate } = useI18n(CONFIG.LANGUAGES.DEFAULT);
    const props = {
      id: "odit",
    } satisfies ComponentProps<typeof ContactForm>;
    const result = await container.renderToString(ContactForm, {
      props,
    });

    expect(result).toContain("</form>");
    expect(result).toContain(translate("form.contact.label.name"));
    expect(result).toContain(translate("form.contact.label.email"));
    expect(result).toContain(translate("form.contact.label.object"));
    expect(result).toContain(translate("form.contact.label.message"));
  });
});
