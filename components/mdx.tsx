import { CodeBlockTabsList } from "fumadocs-ui/components/codeblock";
import type { ComponentProps } from "react";
import { ImageZoom } from "fumadocs-ui/components/image-zoom";
import defaultMdxComponents from "fumadocs-ui/mdx";
import type { MDXComponents } from "mdx/types";

function CodeTabsList(props: ComponentProps<typeof CodeBlockTabsList>) {
  return <CodeBlockTabsList {...props} className="not-prose" />;
}

export function getMDXComponents(components?: MDXComponents) {
  return {
    ...defaultMdxComponents,
    CodeBlockTabsList: CodeTabsList,
    ImageZoom,
    ...components,
  } satisfies MDXComponents;
}

export const useMDXComponents = getMDXComponents;

declare global {
  type MDXProvidedComponents = ReturnType<typeof getMDXComponents>;
}
