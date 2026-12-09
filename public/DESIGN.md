# Topview Design System — rules for agents

Read this file first, then [neutral colors](https://topview-design.vercel.app/tokens/neutral.json).
Index: [llms.txt](https://topview-design.vercel.app/llms.txt).

## How to use

When building a Topview interface, write color as a role name, for example `--tv-color-background`.
Do not add a new raw hex in a component.

The role table is `tokens/neutral.json`. It is the same table as the Gray page.
Copy the hex in that table.
Do not fill a role with a nearby gray, a shadcn default, or the docs reading background `#EFEFEF`.

## Follow these

1. New UI uses only the role names in the table.
2. Text has three tiers: `text`, `text-secondary`, `text-muted`. Do not use `ink` or `muted`. Do not add a fourth tier. `text-disabled` stays deferred.
3. When the text tier is uncertain, use the more solid tier. Do not default to `text-muted`.
4. Hover and focus are not color tokens.
5. A new dark border prefers white alpha. Glass stays out of Gray.
6. Copy the light values in the table. They come from the Ad Studio `:root`. Do not replace them with a shadcn default or the docs reading background `#EFEFEF`.
7. `overlay` is the scrim that dims the page. It is not a menu, and it is not the Overlays component. Do not mix it with `surface-raised`.
8. Locked specimens stay out of these roles: micro-glass `#171717`, skeleton `#2A2A2A`. Menu grounds `#141414` and `#222222` stay out of `surface-raised`.

## Not this round

- Do not change product repositories.
- Do not create Figma variables.
- Do not write `--tv-color-*` into `index.css`.
- Do not add a user light-theme switch.

## MCP

Remote MCP: https://topview-design.vercel.app/mcp
Tools: list_sections, get_section, search_docs.
