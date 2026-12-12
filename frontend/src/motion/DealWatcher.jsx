import { useEffect } from "react";

export default function DealWatcher({ watch }) {
  useEffect(() => {
    const root = document.getElementById("pit");
    if (!root) return undefined;
    const nodes = [...root.querySelectorAll(".studio-card, .house-stat")];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("dealt");
          io.unobserve(entry.target);
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -6% 0px" }
    );
    nodes.forEach((node, index) => {
      node.classList.remove("dealt");
      node.style.setProperty("--deal-delay", `${(index % 7) * 55}ms`);
      io.observe(node);
    });
    return () => io.disconnect();
  }, [watch]);

  return null;
}
