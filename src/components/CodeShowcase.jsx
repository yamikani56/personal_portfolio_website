import { useEffect, useState } from "react";
import { Highlight, themes } from "prism-react-renderer";
import { codeExamples } from "../data/portfolioData.js";

export default function CodeShowcase({ isVisible }) {
  const [typedCharacters, setTypedCharacters] = useState(0);
  const [activeCodeIndex, setActiveCodeIndex] = useState(0);
  const activeCode = codeExamples[activeCodeIndex];

  useEffect(() => {
    if (!isVisible) return undefined;

    const isFinished = typedCharacters >= activeCode.code.length;
    const typingDelay = Math.max(8, 3000 / activeCode.code.length);
    const timeout = window.setTimeout(
      () => {
        if (isFinished) {
          setTypedCharacters(0);
          setActiveCodeIndex((current) => (current + 1) % codeExamples.length);
        } else {
          setTypedCharacters((current) => current + 1);
        }
      },
      isFinished ? 1800 : typingDelay,
    );

    return () => window.clearTimeout(timeout);
  }, [activeCode.code.length, isVisible, typedCharacters]);

  return (
    <section
      id="code-animation"
      className="reveal-on-scroll relative z-10 mx-auto max-w-6xl px-6 py-12 md:py-16"
    >
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-lime-300">
          A little about me
        </p>
        <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">In code</h2>
      </div>

      <div
        className="language-strip mt-6"
        role="list"
        aria-label="Languages shown in the code animation"
      >
        {codeExamples.map((example, index) => (
          <div
            key={example.language}
            className={`language-badge ${index === activeCodeIndex ? "is-active" : ""}`}
            role="listitem"
            aria-current={index === activeCodeIndex ? "true" : undefined}
            title={example.language}
          >
            <span aria-hidden="true">{example.icon}</span>
            <span className="sr-only">{example.language}</span>
          </div>
        ))}
      </div>

      <div
        aria-hidden="true"
        className="code-card mx-auto mt-8 max-w-2xl overflow-hidden rounded-2xl border border-white/10 bg-[#09101d] shadow-2xl shadow-lime-950/30"
      >
        <div className="code-window-bar flex h-12 items-center gap-2 px-5">
          <span className="h-3 w-3 rounded-full bg-red-400/80" />
          <span className="h-3 w-3 rounded-full bg-yellow-400/80" />
          <span className="h-3 w-3 rounded-full bg-lime-400/80" />
          <span className="ml-2 text-xs font-medium text-slate-500">
            {activeCode.fileName}
          </span>
          <span className="ml-auto text-xs font-medium text-lime-300">
            {activeCode.language}
          </span>
        </div>

        <Highlight
          theme={themes.vsDark}
          code={activeCode.code.slice(0, typedCharacters)}
          language={activeCode.prismLanguage}
        >
          {({ tokens, getLineProps, getTokenProps }) => (
            <pre className="animated-code px-5 py-7 text-sm leading-7 sm:px-7">
              {tokens.map((line, lineIndex) => (
                <div
                  {...getLineProps({ line })}
                  key={lineIndex}
                  className="code-line"
                >
                  {line.map((token, tokenIndex) => (
                    <span {...getTokenProps({ token })} key={tokenIndex} />
                  ))}
                  {lineIndex === tokens.length - 1 && (
                    <span className="typing-cursor" />
                  )}
                </div>
              ))}
            </pre>
          )}
        </Highlight>
      </div>
    </section>
  );
}
