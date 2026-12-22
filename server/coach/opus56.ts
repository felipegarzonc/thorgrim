// Extra instructions for Claude Opus 5.6 only, when COACH_MODEL, PLAYER_MODEL or REPORT_MODEL picks it.
// Each one fixes something seen in its answers; other models get their prompts unchanged. Source:
// https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-opus-5-6

const isOpus56 = (model: string) => model.includes("opus-5-6");

/** Reads more than the question needs. Goes before the system prompt, only where there are search tools. */
const FOCUSED_RESEARCH =
  "Keep each tool output small. Use narrow search terms and print only the few lines or the one section you need. Widen only if the first look misses. The reader sees only your final answer, not your research, so anything you found and left out is lost to them.";

/** Sometimes gets a bare number wrong at low or medium effort. */
const WORK_OUT_NUMBERS = "Before you give a number, work the calculation out step by step, in your thinking or with a tool, even when the user asks for the number only.";

/** Goes a little over word limits. */
const WORD_LIMITS =
  "When you're given a maximum word or character count, by the user or in these instructions, aim for about 70% of it, because your replies come out longer than you estimate. When you edit the user's own text or write a piece for a form or application, stay just under the limit instead. A limit given with one request covers only that reply, and one set for the whole conversation holds for later replies until the user asks for something longer. Go over a limit rather than leave out safety information.";

/** Splits lists around quotes. The app's Markdown (web/src/ui.tsx) ends a list at any line that isn't a bullet, indented or not. */
const QUOTES_IN_LISTS = "When a quote belongs to a bullet, write it in quotation marks on the bullet's own line, not on a line of its own, so the list stays one list.";

/** Too terse in long answers. */
const FULL_DETAIL =
  "For this answer only: do not set yourself a word, page or item target. Keep each point tight, but never shorten the work by leaving points out: the reader uses it as the full record and will not re-read the sources, so anything omitted is lost to them. Keep any summary short and let the body run as long as the material needs.";

/** The system prompt of the chat, which has search tools and writes Markdown. */
export const chatSystem = (model: string, system: string) => (isOpus56(model) ? [FOCUSED_RESEARCH, system, WORK_OUT_NUMBERS, QUOTES_IN_LISTS].join("\n\n") : system);

/** The system prompt of what is written to a word limit; `numbers` when the answer also has numbers to work out. */
export const limitedSystem = (model: string, system: string, numbers = false) =>
  isOpus56(model) ? [system, ...(numbers ? [WORK_OUT_NUMBERS] : []), WORD_LIMITS].join("\n\n") : system;

/** The system prompt of what only works out numbers. */
export const numbersSystem = (model: string, system: string) => (isOpus56(model) ? `${system}\n\n${WORK_OUT_NUMBERS}` : system);

/** Sent after the question for briefs and reviews: in the player's turn, as the system prompt can't change mid-conversation. */
export const fullDetailNote = (model: string) => (isOpus56(model) ? FULL_DETAIL : undefined);
