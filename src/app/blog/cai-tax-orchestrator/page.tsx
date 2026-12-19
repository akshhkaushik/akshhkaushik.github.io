import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "CA-OS: what I built to take the labour out of a CA firm's month",
  description:
    "How CA-OS runs GST, TDS and income-tax engagements up to a partner's signature: the five stages, the checks that are code, the plan-first contract, the roster and 2B data path, two bugs, and the numbers from a fifteen-client run.",
  alternates: { canonical: "/blog/cai-tax-orchestrator/" },
  openGraph: {
    title: "CA-OS: what I built to take the labour out of a CA firm's month",
    description:
      "A tax orchestrator for CA firms, up to the signature and no further. Design, data path, two bugs, and the numbers from a real run.",
    url: "/blog/cai-tax-orchestrator/",
    siteName: "Aksh Kaushik",
    type: "article",
  },
};

const gstRows: [string, string][] = [
  ["Outward taxable", "₹29,87,650.00"],
  ["Output tax (CGST + SGST + IGST)", "₹5,05,454.00"],
  ["ITC claimed, 2B-matched only", "₹1,77,474.00"],
  ["Net cash payable", "₹3,27,980.00"],
  ["Invoices matched to 2B", "6 of 7"],
  ["Exception", "Trimurti Transport, VT-P/0414, ₹3,125.00 excluded"],
  ["Warnings at the gate", "6 (that exception, plus 5 low-confidence bank lines)"],
];

function P({ children }: { children: React.ReactNode }) {
  return <p className="mt-5 leading-[1.75] text-muted">{children}</p>;
}

function H2({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2
      id={id}
      className="mt-16 border-t border-line pt-10 text-3xl leading-tight tracking-tight sm:text-4xl"
      style={{ fontFamily: "var(--font-instrument-serif), ui-serif, Georgia, serif" }}
    >
      {children}
    </h2>
  );
}

function H3({ children }: { children: React.ReactNode }) {
  return (
    <h3
      className="mt-10 text-2xl leading-snug tracking-tight"
      style={{ fontFamily: "var(--font-instrument-serif), ui-serif, Georgia, serif" }}
    >
      {children}
    </h3>
  );
}

function Code({ children }: { children: string }) {
  return (
    <pre className="mt-5 overflow-x-auto rounded-md border border-line bg-paper-2 p-4 font-mono text-[0.78rem] leading-relaxed text-ink">
      <code>{children}</code>
    </pre>
  );
}

function Aside({ children }: { children: React.ReactNode }) {
  return (
    <div className="mt-6 border-l-2 border-accent pl-4 text-sm leading-relaxed text-muted">
      {children}
    </div>
  );
}

export default function Post() {
  return (
    <>
      <header className="sticky top-0 z-40 border-b border-line/70 bg-paper/70 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-3xl items-center justify-between px-6 sm:px-8">
          <Link href="/" className="font-serif text-xl leading-none tracking-tight">
            Aksh Kaushik
          </Link>
          <nav className="flex items-center gap-6">
            <Link href="/blog" className="text-sm text-muted transition-colors hover:text-ink">
              Blog
            </Link>
            <a
              href="mailto:akshhkaushik@gmail.com"
              className="text-sm text-muted transition-colors hover:text-ink"
            >
              Email
            </a>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-6 pb-24 sm:px-8">
        <article>
          <div className="pt-16 sm:pt-20">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <span className="eyebrow">Engineering</span>
              <span className="eyebrow">19 December 2026</span>
              <span className="eyebrow">13 min read</span>
            </div>
            <h1
              className="mt-6 text-[clamp(2.2rem,5.4vw,3.4rem)] leading-[1.05] tracking-tight"
              style={{ fontFamily: "var(--font-instrument-serif), ui-serif, Georgia, serif" }}
            >
              CA-OS: what I built to take the labour out of a CA firm&apos;s month
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
              A tax orchestrator that runs GST, TDS and income-tax engagements up to the point
              where a partner signs, and no further. This is the design, the data path, the two
              bugs that mattered, and the numbers from a fifteen-client run.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
              <a
                href="https://github.com/akshhkaushik/CAI"
                target="_blank"
                rel="noopener noreferrer"
                className="tlink font-medium"
              >
                Source on GitHub ↗
              </a>
              <span className="text-faint">Python, FastAPI, LangGraph, React</span>
            </div>
          </div>

          <div className="mt-14">
            <P>
              CA-OS is an operating system for chartered accountancy firms in India. It takes a firm&apos;s client list, a month of a client&apos;s registers, and a
              request in plain words, and runs a GST, TDS or income-tax engagement up to the point
              where a partner signs. It files nothing.
            </P>
            <P>
              I built it because the month a CA firm runs is mostly labour, and the labour is the
              same every month. What follows is how it works, what broke on the way, and what the
              numbers looked like when I ran it end to end.
            </P>

            <H2 id="the-month">The month</H2>
            <P>
              A CA firm&apos;s month runs in nine steps. Documents arrive from the client over email
              or WhatsApp. Someone types them into the books. Every purchase in the books is
              checked against what the vendor actually filed on the portal, the GSTR-2B. The return
              is computed: for GST the 3B, for TDS the 26Q, for income tax the ITR form and the
              cheaper regime. Someone notices the shortfalls, a challan paid short, interest under
              s.201(1A), a vendor who never filed. The workings get assembled, usually at night, so
              a partner can review them in the morning. The partner reviews and signs. Someone
              files on the portal with the client&apos;s consent and an OTP. Everything is archived,
              because an assessment can arrive years later.
            </P>
            <P>
              Six of those nine are labour: transcription, matching, arithmetic, noticing,
              assembling, archiving. Three need a person and a licence. The software takes the six
              and deliberately leaves the three alone.
            </P>
            <P>
              One client&apos;s month in my test set was eight sales invoices, seven purchase
              invoices, six bank lines, and a GSTR-2B carrying six of those seven purchases.
              Twenty-one documents, one reconciliation, one 3B. The arithmetic per client is small.
              The problem is that it repeats for every client, every month, with a deadline
              attached, and the exceptions are the part that actually needs someone to look. The
              work is not hard. It is unbounded, because it scales with the client list and not
              with the difficulty.
            </P>

            <H2 id="design">The design</H2>
            <P>
              An engagement is one filing for one client. It moves through five stages the console
              shows as a rail: what is due, inputs, prepared, sign, and filed and kept. The first
              two are intake, the third is where the computation happens, the fourth is a human
              decision, and the last produces the record.
            </P>

            <H3>Five stages, one state machine</H3>
            <P>
              Each filing is a LangGraph state graph, not a script. For GST the nodes are collect,
              extract, post the ledger, reconcile against 2B, prepare the 3B, run the validation
              gauntlet, then either a bounded repair loop or human review, then file, then lock the
              period. Every node writes to a hash-chained audit log, so each record carries the
              previous record&apos;s hash and a later edit breaks the chain instead of passing
              unnoticed. The same shape serves TDS and income tax, with different nodes and the
              same gate.
            </P>

            <H3>The checks are code, not a model</H3>
            <P>
              The validation gauntlet is plain Python and there is no model anywhere near it. For
              the 3B it asserts that outward taxable supplies equal the sales register total, that
              ITC claimed does not exceed the ITC the 2B supports, and that net payable equals
              output tax minus ITC. A failure stops the run and sends it back with a reason. Three
              tries, then a person gets the failure and the context.
            </P>
            <P>
              There is one deliberate exception, and it is the interesting one. When an invoice
              states a tax amount that disagrees with rate times value by more than a rupee, the
              run does not fail and the software does not silently pick a number. The invoice wins,
              because the invoice is the evidence, and the disagreement travels to the gate as a
              finding with both figures attached to the invoice number. A model that is usually
              right is worth nothing in a filing. Code that either passes or stops is worth
              something, and a disagreement a partner can see is worth more than either.
            </P>

            <H3>A plan before any action</H3>
            <P>
              The chat bar is the part people try first, so it is the part that needs the tightest
              contract. Every request goes to a planner before anything runs. The planner returns a
              plan: the client it resolved, the deliverable, the ordered steps, and an envelope
              around them that states the intent, the jurisdiction, the filing type, the portal,
              the applicable law, the due date, the documents the client still owes, and whether
              the run is blocked on them. If the client is not in the firm, the plan says so and
              nothing executes. If the request is outside what the system does, the plan says that
              too, instead of matching the request to the nearest thing it can do.
            </P>
            <P>
              A plan is not a preview. It is the permission to act. An action tool cannot run
              until a plan for that turn has been accepted, and that rule lives in the server loop
              rather than in the prompt. I will come back to why.
            </P>

            <H3>The signature is the boundary</H3>
            <P>
              Every engagement suspends before filing. The graph calls an interrupt and stops with
              a review package: the decision, the money at stake, the four figures that matter, and
              every warning the run produced. Nothing downstream runs until a human answers.
            </P>
            <P>
              The answer has to come from a partner&apos;s own session. The decision endpoint
              checks the role on the request and returns 403 for an article, who can send work back
              but cannot approve it. The approver recorded on the filing is taken from the session,
              never from the request body, so a name in a payload approves nothing. There is no
              tool in the agent&apos;s toolbox that approves a filing, which means no prompt, no
              chat message and no tool call can get past the gate. And the mock filing server
              itself refuses to file without an approval id.
            </P>
            <Aside>
              This is the part a practising firm asks about first. Software that can file on its
              own is a liability for a firm whose partner&apos;s name goes on the return. Software
              that prepares everything and stops in front of that partner is the only version of
              this that a firm can put near a client&apos;s books.
            </Aside>

            <H2 id="data">The data path</H2>

            <H3>The roster, matched by meaning</H3>
            <P>
              {"The first thing a firm does is load its client list, and a firm's client list is its own spreadsheet with its own column names. Requiring a fixed template would make the software useless on day one, so the importer does not look for exact headers. It normalises every header to bare lowercase alphanumerics and then matches it against alias fragments per field. \"Name of assessee\", \"client name\", \"taxpayer\" and \"party\" all resolve to the client name. \"Deduction under chapter VI-A\", \"deduction u/s 80C\" and plain \"80c\" all resolve to the same field."}
            </P>
            <P>
              Two details make it survive a real export. First, it does not trust the first line to
              be the header: it scores the first twenty rows by how many cells look like column
              names and takes the best one, so a title banner or a blank line at the top does not
              break the import. Second, it prefers a stated income figure and falls back to turnover
              minus expenses only for rows where income is blank, and it keeps an
              &quot;Income Tax&quot; column out of the income field on purpose.
            </P>
            <P>
              Then it computes, for every client, the tax under both regimes, and reports what it
              detected. The result carries the imported count, the detected column mapping, and the
              row errors. A bad row is reported by number and never sinks the batch.
            </P>

            <H3>Registers, and a ledger that has to balance</H3>
            <P>
              A client&apos;s month arrives as four CSVs: sales invoices, purchase invoices, bank
              lines, and the portal&apos;s 2B. Each invoice is extracted with its own arithmetic
              self-check. Where the register states CGST, SGST or IGST, those figures are used and
              compared against rate times value. Where it does not, the tax is computed from the
              rate and the counterparty&apos;s state code.
            </P>
            <P>
              Posting is real double entry. A sale debits trade receivables for the invoice total
              and credits sales for the taxable value, with one line per tax head that is actually
              non-zero. A purchase debits purchases, adds the input tax lines, and credits trade
              payables. A bank line is classified by a cascade of rules and lands on an account
              with a confidence, and every entry is validated server-side: debits must equal
              credits or the posting raises. Confidence is not decoration. It travels from the
              extraction check into the entry, and anything under 0.9 is listed at the gate.
            </P>

            <H3>The 2B, and the credit that is not claimed</H3>
            <P>
              Reconciliation is where the money actually hides, so it is the node I wrote most
              carefully. A key match is not a reconciliation: an invoice the vendor filed at a
              different value is not the same invoice. So the node runs two passes.
            </P>
            <P>
              For every purchase in the books it looks up (GSTIN, invoice number) in the 2B. If the
              invoice is missing, that is a vendor who has not filed, and the whole tax on that
              invoice is recorded as credit at risk. If it is present, the eligible credit is the
              lower of the books figure and the portal figure, and a difference beyond a rupee is
              recorded as a value mismatch with the gap as the amount at risk. The second pass goes
              the other way: a 2B line that is not in the purchase register is credit the client
              has not claimed this period, and it is reported too.
            </P>
            <P>
              The claim is then the sum of eligible credit only. Credit at risk is excluded from
              the claim, not claimed with a warning attached, because claiming it is exactly how a
              client gets a demand two years later with interest. The gate lists each exception
              with its reason and its amount.
            </P>

            <H2 id="bugs">Two bugs</H2>

            <H3>The 3B that was missing every inter-state invoice</H3>
            <P>
              The tax split assumed every supply was intra-state: CGST and SGST each got half the
              rate, and IGST was never produced. The 3B then added up CGST and SGST. An invoice to
              a party in another state carried no IGST in the books, so its tax never entered
              output tax, and the net payable came out understated by the whole of it.
            </P>
            <P>
              No test caught it, and no test could have. Every sample counterparty in the repo was
              in the same state as the client, so the suite never produced an IGST line. It
              surfaced in review, reading the 3B computation against an inter-state invoice and
              noticing the tax had nowhere to go. The demo data was the reason it survived: a
              fixture that is uniformly intra-state cannot exercise the branch that does not exist.
            </P>
            <P>
              The fix reads the state from the GSTIN&apos;s first two digits and splits the tax by
              whether the counterparty&apos;s state code differs from the client&apos;s:
            </P>
            <Code>{`def _is_inter_state(state, party_gstin):
    code = (party_gstin or "")[:2]
    return bool(code) and code != (state.get("gstin") or "")[:2]`}</Code>
            <P>and the 3B now sums all three heads:</P>
            <Code>{`output_tax = round(sum(s["cgst"] + s["sgst"] + s.get("igst", 0.0)
                       for s in sales), 2)`}</Code>
            <P>
              A regression test with an out-of-state vendor came with it, and the same review found
              a second problem in the same area: reconciliation was matching keys without comparing
              amounts, so a vendor who filed the same invoice number at half the value would have
              matched. That is the two-pass comparison described above.
            </P>

            <H3>The model that skipped the plan</H3>
            <P>
              The plan-first contract started as an instruction in the system prompt: state the
              plan, then act. That works with a large model and fails with a small one. Running the
              chat against a 3B model on a laptop, it would sometimes call an action tool straight
              away, with no plan on the record. A prompt is a request, not a rule, and the failure
              mode is silent: the action runs and the partner never sees what the model thought it
              was doing.
            </P>
            <P>
              The fix moved the rule out of the prompt and into the loop. If no plan has been
              accepted in this turn, any action tool is rewritten before it executes:
            </P>
            <Code>{`if plan is None:
    calls = [(n, a) if n == "plan" else
             ("__needs_plan__", {"wanted": n}) for n, a in calls]`}</Code>
            <P>
              The rewritten call returns a correctable error naming the tool it wanted and the
              instruction: call the plan tool first, state the client, the deliverable and the
              steps, then call this tool again. The model reads it, calls plan, and retries. The
              guard is in both model paths, so it does not depend on which model is configured, and
              the correction is visible in the transcript rather than hidden. A small model still
              plans badly sometimes. It can no longer act without planning.
            </P>

            <H2 id="run">The run</H2>
            <P>
              Two data sets, both built for the test and labelled as such. A roster of fifteen
              assessees, one row each, mixed proprietorships, partnerships, LLPs and companies
              across eight states, turnover from ₹28.6 lakh to ₹2.46 crore, with invented but
              well-formed PANs and GSTINs. And one GST client&apos;s November 2026 registers: the
              eight sales invoices, seven purchases, six bank lines and 2B described earlier, with
              two deliberately inter-state documents so IGST is exercised.
            </P>
            <P>The roster import, straight through the console:</P>
            <ul className="mt-5 space-y-2 leading-relaxed text-muted">
              <li className="flex gap-3">
                <span className="mt-2.5 h-px w-4 shrink-0 bg-accent" />
                <span>15 clients imported, 0 row errors, both regimes computed for each.</span>
              </li>
              <li className="flex gap-3">
                <span className="mt-2.5 h-px w-4 shrink-0 bg-accent" />
                <span>₹31,39,240 firm-wide for AY 2026-27, with the new regime recommended for
                all fifteen.</span>
              </li>
              <li className="flex gap-3">
                <span className="mt-2.5 h-px w-4 shrink-0 bg-accent" />
                <span>Eight of the fifteen at zero tax under the new regime, because their income
                falls under the ₹12 lakh rebate. That is the Finance Act 2025 slabs being read
                correctly, and it is the most useful screen for a firm: the clients where the
                choice actually costs money are the ones worth a conversation.</span>
              </li>
              <li className="flex gap-3">
                <span className="mt-2.5 h-px w-4 shrink-0 bg-accent" />
                <span>The largest single saving was Indus Software Solutions: ₹16,90,260 under the
                old regime against ₹14,75,760 under the new, a saving of ₹2,14,500 on the same
                income.</span>
              </li>
            </ul>
            <P>
              One GST filing, Vyapar Traders, November 2026, to the Sign stage in under a second:
            </P>
            <table className="mt-6 w-full border-collapse text-sm">
              <tbody>
                {gstRows.map(([k, v]) => (
                  <tr key={k} className="border-b border-line">
                    <th className="py-3 pr-6 text-left font-normal text-muted">{k}</th>
                    <td className="py-3 text-right font-mono text-[0.82rem] text-ink">{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <P>
              Six of seven purchases matched the portal. The seventh, Trimurti Transport, invoice
              VT-P/0414, is a vendor who has not filed. ₹3,125 of credit sat there, was excluded
              from the claim, and was shown at the gate as an exception rather than folded into the
              total. On approval, the pack builds itself from the same numbers: the workings, the
              register and the summary, with the audit trail behind them.
            </P>

            <H2 id="limits">What it does not do</H2>
            <P>Worth being exact about, because the gaps are the honest part of a write-up.</P>
            <ul className="mt-5 space-y-3 leading-relaxed text-muted">
              <li>
                <span className="text-ink">It files nothing.</span>{" "}Submission sits behind an
                adapter seam. A live portal needs a GSP or ERI licence, the client&apos;s consent
                and an OTP, and none of that is wired.
              </li>
              <li>
                <span className="text-ink">The acknowledgement is a mock.</span>{" "}It looks like an
                ARN because it is built the same way, but it comes from the mock server, and the
                Filed stage says so on screen under the acknowledgement string.
              </li>
              <li>
                <span className="text-ink">The 26AS tie-out is not a real check yet.</span>{" "}The
                ERI mock returns credits and the graph sums them. A real tie-out has to match the
                portal&apos;s file against the books by deductor, section and amount, and that is
                not built.
              </li>
              <li>
                <span className="text-ink">Extraction reads structured registers, not PDFs.</span>{" "}
                The arithmetic self-check and the discrepancy reporting are real. The OCR in front
                of them is a seam, and a firm&apos;s worst client will find the edge of it.
              </li>
              <li>
                <span className="text-ink">Bank narration classification is weak.</span> Five of
                the six bank lines in the test data post at 30% confidence. The gate lists them,
                which is the system being honest, but honest is not the same as good.
              </li>
              <li>
                <span className="text-ink">The console is tested on Chromium only.</span>
              </li>
            </ul>
            <P>
              The suite is 152 tests. It covers the pipelines, the rejection paths, balanced
              entries, credit at risk, the regime optimizer, the audit chain and the auth and
              tenancy rules, including a test per bug fixed in review. It does not cover a real
              model driving a real portal, because there was no key and no portal.
            </P>

            <H2 id="next">What I would do next</H2>
            <P>
              The order is set by what a firm would need before it trusts the thing with a real
              client, not by what is fun to build.
            </P>
            <P>
              First, the last mile. The mock GSTN, TRACES and ERI servers already have the verbs a
              real integration has, which makes the adapter the work rather than the interface.
              That work is mostly not code: it is a licence, a consent flow, and an OTP the client
              actually receives.
            </P>
            <P>
              Second, make the 26AS tie-out real, since a TDS or income-tax engagement that cannot
              tie credits to the portal is not finished. Third, real extraction: the classifier and
              the extraction verifier belong where the cascade already has a seam, and until they
              are there the system reads registers rather than a client&apos;s actual inbox.
            </P>
            <P>
              Fourth, the bank narration. Five lines out of six at 30% confidence is the weakest
              number in the run, and it is also the most fixable, because narration matching is a
              problem with a lot of structure in it.
            </P>
            <P>
              And then the only test that matters: one firm&apos;s month, with its worst client,
              measured. The computation is already under a second, so speed is not the number to
              chase. What a partner&apos;s review becomes when the reconstruction is done for them
              is the number that decides whether this is worth using.
            </P>
          </div>

          <div className="mt-16 border-t border-line pt-8">
            <p className="text-sm leading-relaxed text-muted">
              The code is at{" "}
              <a
                href="https://github.com/akshhkaushik/CAI"
                target="_blank"
                rel="noopener noreferrer"
                className="tlink"
              >
                github.com/akshhkaushik/CAI
              </a>
              . It runs offline: clone it, start the server, and the console works with a local
              model or none at all. If you want to argue with any of this, my email is below.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
              <a href="mailto:akshhkaushik@gmail.com" className="tlink font-medium">
                akshhkaushik@gmail.com
              </a>
              <Link href="/blog" className="tlink text-muted">
                All posts
              </Link>
            </div>
          </div>
        </article>
      </main>
    </>
  );
}
