# Components
Flow in src/index.tsx draws two SVG endpoints and ordered, directional messages. Use two short node names and at most two events. Each event takes a zero-based word index, label and reverse flag. Lesson composes normalized audio, optional muted footage and four-word caption groups. Short and Wide use 30 fps. Other topologies require new components.

## Dialogue components
art.tsx provides Friend, Sheet, Model, Book, Arrow, Museum, T and At. reel.tsx combines them with a moving lens, persistent prompt and matched answer. cover.tsx reuses the same geometry.
library.tsx provides Pipeline with optional perspective, Traffic for repeated requests and persistent channels, Trace for terminal or code, ArrayScan and Counter. paths supplies illustrative ordered labels for infrastructure and AI. These are primitives. Review every edge and add branching, domain-specific state, syntax tokens and custom timing when needed. No proof of a real deployment is implied. Limit pipelines to four nodes.
