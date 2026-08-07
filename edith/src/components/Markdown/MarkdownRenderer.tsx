import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";

import "highlight.js/styles/github-dark.css";

interface Props {
  content: string;
}

export default function MarkdownRenderer({ content }: Props) {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      rehypePlugins={[rehypeHighlight]}
      components={{
        h1: ({ children }) => (
          <h1 className="mb-4 mt-6 text-3xl font-bold text-white">
            {children}
          </h1>
        ),

        h2: ({ children }) => (
          <h2 className="mb-3 mt-6 text-2xl font-semibold text-white">
            {children}
          </h2>
        ),

        h3: ({ children }) => (
          <h3 className="mb-2 mt-5 text-xl font-semibold text-white">
            {children}
          </h3>
        ),

        p: ({ children }) => (
          <p className="mb-4 whitespace-pre-wrap leading-8 text-slate-200">
            {children}
          </p>
        ),

        ul: ({ children }) => (
          <ul className="mb-4 list-disc space-y-2 pl-6 text-slate-200">
            {children}
          </ul>
        ),

        ol: ({ children }) => (
          <ol className="mb-4 list-decimal space-y-2 pl-6 text-slate-200">
            {children}
          </ol>
        ),

        li: ({ children }) => <li>{children}</li>,

        table: ({ children }) => (
          <div className="my-4 overflow-x-auto rounded-xl border border-white/10">
            <table className="min-w-full">{children}</table>
          </div>
        ),

        thead: ({ children }) => (
          <thead className="bg-white/10">{children}</thead>
        ),

        tbody: ({ children }) => <tbody>{children}</tbody>,

        tr: ({ children }) => (
          <tr className="border-b border-white/5">{children}</tr>
        ),

        th: ({ children }) => (
          <th className="px-4 py-3 text-left font-semibold text-white">
            {children}
          </th>
        ),

        td: ({ children }) => (
          <td className="px-4 py-3 text-slate-300">{children}</td>
        ),

        blockquote: ({ children }) => (
          <blockquote className="my-4 border-l-4 border-cyan-500 pl-4 italic text-slate-300">
            {children}
          </blockquote>
        ),

        code(props) {
          const { inline, className, children, ...rest } = props as any;

          if (inline) {
            return (
              <code
                className="rounded bg-white/10 px-1.5 py-0.5 text-cyan-300"
                {...rest}
              >
                {children}
              </code>
            );
          }

          return (
            <pre className="my-4 overflow-auto rounded-2xl bg-[#111827] p-4">
              <code className={className} {...rest}>
                {children}
              </code>
            </pre>
          );
        },
      }}
    >
      {content}
    </ReactMarkdown>
  );
}
