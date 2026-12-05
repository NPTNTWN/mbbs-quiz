# UI standard

- Separate muted section and mark metadata from semibold prompts. Use one results heading.
- Put case titles before a neutral scenario panel. Preserve source wording and paragraph breaks. Separate numbered subquestions and keep answer reveals independent.
- Use a compact neutral “Model answer pending” line and a blue accent for supplied answers. Escape content and support plain-text paragraphs, hash headings and dash or asterisk lists.
- Reuse theme variables and native control colors. Follow system appearance until the user taps the sun/moon toggle. Persist the manual choice locally. Pair header icons at 44 × 44 CSS pixels.
- Keep mobile targets near 44 × 44 CSS pixels with wrapping. Use blue for primary actions and outlined controls for secondary actions.
- Label native controls, expose reveal state with aria-expanded and preserve keyboard focus after toggling.

When bumping appInfo.version, update the matching ?v= values on local CSS and script tags in index.html and quiz.html. The registry applies the version to dynamically loaded question banks.

Owner testing must follow a natural, sequential navigation route. Group checks by screen, minimize unnecessary page switching, and test only affected components for minor updates. Avoid repeating previously accepted tests unless regression is suspected.
