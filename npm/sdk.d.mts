/** What azet tells while it works, as `azet -p --json` prints it. */
export type Step =
  | { type: 'session'; id: string; cwd: string; model: string; folders?: string[] }
  /** Words of azet to you. The last of them is the answer. */
  | { type: 'text'; text: string }
  /** It begins a step: `bash`, `read`, `edit` and so on. `arguments` is JSON. */
  | { type: 'tool'; id: string; name: string; arguments: string }
  /** How that step ended, with the first 8,000 characters of what it gave. */
  | { type: 'result'; id: string; error: boolean; text: string }
  | { type: 'usage'; [count: string]: unknown }
  | { type: 'notice'; text: string }
  | { type: 'done'; ok: boolean; answer: string; why?: string; steps: number; credits?: number }

export interface Options {
  /** The folder to work in. Without it, the one your program runs in. */
  cwd?: string
  /** More folders to work in. */
  addDirs?: string[]
  /** An AZET key. Without it, the sign-in of this computer, or AZET_API_KEY. */
  apiKey?: string
  /** `azet`, or a model of another company you connected, such as `openai/gpt-6.2-sol`. */
  model?: string
  effort?: 'off' | 'low' | 'high' | 'max'
  /** At this much credit, or after this many steps, azet says how far it got and ends with `ok: false`. */
  maxCredits?: number
  maxSteps?: number
  /** Look, change nothing. */
  readOnly?: boolean
  /** Change files in this folder only, and open no keys or passwords. */
  sandbox?: boolean
  /** No files, no web, no commands: words alone. */
  noTools?: boolean
  /** Go on with an earlier job: the `session` of its result. `fork` goes on in a copy. */
  resume?: string
  fork?: string
  /** Keep nothing of this job. */
  noSession?: boolean
  /** A JSON Schema of an object. The answer comes in that shape, as `data`. */
  schema?: object
  /** More variables for what azet runs. */
  env?: Record<string, string>
  /** Ends the job. */
  signal?: AbortSignal
  /** What azet writes beside its work: that it is being fetched, that it waits for the connection. */
  onLog?: (text: string) => void
}

export interface Result<T = unknown> {
  ok: boolean
  answer: string
  /** The answer in the shape of `schema`. */
  data: T
  /** Why it ended before it was done. */
  why?: string
  /** For `resume` and `fork`. */
  session: string
  steps: number
  credits?: number
}

/** One job: `await` it for the result, or go through it with `for await` for each step as it comes. */
export interface Job<T = unknown> extends PromiseLike<Result<T>>, AsyncIterable<Step> {
  catch<R = never>(no?: (why: any) => R | PromiseLike<R>): Promise<Result<T> | R>
  finally(f?: () => void): Promise<Result<T>>
  stop(): void
}
export function azet<T = unknown>(task: string, options?: Options): Job<T>
export default azet
