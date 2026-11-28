import { COIN } from './lib/coin'

const facts = [
  {
    n: '01',
    title: 'Botanically, a berry',
    body: 'Bananas are technically berries, while strawberries are not. Nature has a sense of humor.',
  },
  {
    n: '02',
    title: 'A giant herb',
    body: 'The banana plant is the largest herb on Earth. It has no woody trunk, just layered leaf sheaths.',
  },
  {
    n: '03',
    title: 'Peel, hold, repeat',
    body: 'The peel comes off in one tidy motion, and the fruit inside is ready. Hold tight, then do it again.',
  },
]

export function App() {
  return (
    <div className="min-h-screen bg-[#ffe135] text-[#1a1700] font-sans selection:bg-[#1a1700] selection:text-[#ffe135]">
      <main className="mx-auto flex max-w-5xl flex-col gap-16 px-6 pb-16 pt-16 md:pt-24">
        <section className="flex flex-col items-start gap-6">
          <p className="inline-block rounded-full border-2 border-[#1a1700] px-3 py-1 text-xs font-bold uppercase tracking-[0.15em]">
            ${COIN.symbol} · {COIN.name}
          </p>
          <h1 className="font-display text-6xl font-extrabold leading-[0.95] tracking-[-0.04em] md:text-8xl">
            Peel it. Hold it.
            <br />
            <span className="underline decoration-[#1a1700] decoration-[6px] underline-offset-8">
              Go bananas.
            </span>
          </h1>
          <p className="max-w-2xl text-xl font-medium md:text-2xl">
            {COIN.description || `${COIN.name} is the banana-themed memecoin for people who like their fruit fresh and their tokens loud.`}
          </p>
        </section>

        <section className="grid gap-6 md:grid-cols-3">
          {facts.map((f) => (
            <article
              key={f.n}
              className="flex flex-col gap-4 rounded-3xl border-2 border-[#1a1700] bg-white p-6 shadow-[8px_8px_0_#1a1700]"
            >
              <span className="font-mono text-sm font-bold">{f.n}</span>
              <h2 className="font-display text-2xl font-bold leading-tight">{f.title}</h2>
              <p className="text-base leading-relaxed">{f.body}</p>
            </article>
          ))}
        </section>

        <footer className="flex flex-col items-start justify-between gap-4 border-t-2 border-[#1a1700] pt-6 sm:flex-row sm:items-center">
          <a href="https://apefold.fun" className="flex items-center gap-3 font-bold">
            <img src="/apefold/ape.png" alt="" className="h-8 w-8" />
            <span className="text-sm uppercase tracking-[0.12em]">Built on ApeFold</span>
          </a>
          <p className="text-sm font-medium">Not financial advice. Just bananas.</p>
        </footer>
      </main>
    </div>
  )
}
