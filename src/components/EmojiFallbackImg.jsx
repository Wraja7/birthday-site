import { useState } from "react";

export default function EmojiFallbackImg({ src, fallback = "✨", className = "", style = {}, alt = "" , ...props}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <span
        className={className}
        style={{
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: style?.width || style?.fontSize || "40px",
          ...style,
        }}
        {...props}
      >
        {fallback}
      </span>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      style={style}
      onError={() => setFailed(true)}
      {...props}
    />
  );
}
