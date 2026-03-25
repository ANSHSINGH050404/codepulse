const c = {
  reset:  "\x1b[0m",
  bold:   "\x1b[1m",
  dim:    "\x1b[2m",
  green:  "\x1b[32m",
  yellow: "\x1b[33m",
  cyan:   "\x1b[36m",
  red:    "\x1b[31m",
  gray:   "\x1b[90m",
};

function fmt(color: string, symbol: string, msg: string): string {
  return `${color}${symbol}${c.reset} ${msg}`;
}

export const log = {
  info:    (msg: string) => console.log(fmt(c.cyan,   "◆", msg)),
  success: (msg: string) => console.log(fmt(c.green,  "✓", msg)),
  warn:    (msg: string) => console.log(fmt(c.yellow, "⚠", msg)),
  error:   (msg: string) => console.error(fmt(c.red,  "✗", msg)),
  dim:     (msg: string) => console.log(`${c.dim}${msg}${c.reset}`),
  bold:    (msg: string) => console.log(`${c.bold}${msg}${c.reset}`),
  blank:   ()            => console.log(),
};

export function banner(): void {
  console.log(`
${c.bold}${c.cyan}  ██████╗ ██████╗ ██████╗ ███████╗██████╗ ██╗   ██╗██╗     ███████╗███████╗${c.reset}
${c.bold}${c.cyan} ██╔════╝██╔═══██╗██╔══██╗██╔════╝██╔══██╗██║   ██║██║     ██╔════╝██╔════╝${c.reset}
${c.bold}${c.cyan} ██║     ██║   ██║██║  ██║█████╗  ██████╔╝██║   ██║██║     ███████╗█████╗  ${c.reset}
${c.bold}${c.cyan} ██║     ██║   ██║██║  ██║██╔══╝  ██╔═══╝ ██║   ██║██║     ╚════██║██╔══╝  ${c.reset}
${c.bold}${c.cyan} ╚██████╗╚██████╔╝██████╔╝███████╗██║     ╚██████╔╝███████╗███████║███████╗${c.reset}
${c.bold}${c.cyan}  ╚═════╝ ╚═════╝ ╚═════╝ ╚══════╝╚═╝      ╚═════╝ ╚══════╝╚══════╝╚══════╝${c.reset}
${c.dim}  auto-maintains skill.md + agent.md on every commit${c.reset}
`);
}