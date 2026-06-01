import React from "react";

type ContentWidgetProps = {
  title?: string;
  subtitle?: string;
  paragraphs?: string[] | string;
  className?: string;
};

export default function ContentWidget({
  title,
  subtitle,
  paragraphs,
  className = "",
}: ContentWidgetProps) {
  const renderParagraphs = () => {
    if (!paragraphs) return null;

    const list = Array.isArray(paragraphs) ? paragraphs : [paragraphs];

    return list.map((text, idx) => (
      <p key={idx} className="text-gray-600 leading-relaxed mb-3">
        {text}
      </p>
    ));
  };

  return (
    // <div className={`bg-white p-6 rounded-xl shadow-md ${className}`}>
    <div className={`animate-float-up w-full shadow-2xl rounded-3xl border border-slate-200 bg-white/80 p-8 shadow-xl shadow-slate-200/30 backdrop-blur-lg`}>
      {title && (
        <h2 className="home-title">{title}</h2>
      )}

      {subtitle && (
        <h3 className="text-sm font-medium text-gray-500 mb-4">{subtitle}</h3>
      )}

      <div>{renderParagraphs()}</div>
    </div>
  );
}