import Head from 'next/head';

export default function Home() {
  return (
    <>
      <Head>
        <title>Folio · Redesign in progress</title>
        <meta
          name="description"
          content="A minimal running check for the Folio redesign."
        />
      </Head>
      <main className="page">
        <div className="card">
          <span className="eyebrow">FOLIO · REDESIGN</span>
          <h1>It’s running.</h1>
          <p>
            This is a clean starting point for the new portfolio. The old pages
            and Chakra UI have been removed.
          </p>
          <span className="status">
            <span className="dot" aria-hidden="true" /> Next.js is ready
          </span>
        </div>
        <style jsx>{`
          :global(*) {
            box-sizing: border-box;
          }
          :global(body) {
            margin: 0;
            background: #f5f3ee;
            color: #171815;
            font-family: Inter, ui-sans-serif, system-ui, -apple-system,
              BlinkMacSystemFont, "Segoe UI", sans-serif;
          }
          .page {
            min-height: 100vh;
            display: grid;
            place-items: center;
            padding: 24px;
          }
          .card {
            width: min(100%, 620px);
            padding: clamp(32px, 8vw, 72px);
            border: 1px solid #e3e0d8;
            border-radius: 20px;
            background: #fffefa;
            box-shadow: 0 24px 70px rgb(32 30 22 / 7%);
          }
          .eyebrow {
            color: #60635b;
            font-size: 12px;
            font-weight: 650;
            letter-spacing: 0.13em;
          }
          h1 {
            margin: 28px 0 12px;
            font-size: clamp(42px, 9vw, 68px);
            letter-spacing: -0.065em;
            line-height: 0.98;
          }
          p {
            max-width: 38ch;
            margin: 0;
            color: #575950;
            font-size: 17px;
            line-height: 1.65;
          }
          .status {
            display: inline-flex;
            align-items: center;
            gap: 9px;
            margin-top: 32px;
            padding: 10px 14px;
            border-radius: 999px;
            background: #edf2e5;
            color: #354b28;
            font-size: 13px;
            font-weight: 600;
          }
          .dot {
            width: 8px;
            height: 8px;
            border-radius: 50%;
            background: #5e8c3e;
          }
        `}</style>
      </main>
    </>
  );
}
