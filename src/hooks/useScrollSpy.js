import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

// Returns the id of the section currently in the middle of the screen
export default function useScrollSpy(ids) {
  const [active, setActive] = useState("");
  const { pathname } = useLocation();
  useEffect(() => {
    if (pathname !== "/") return setActive("");
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ids.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, [pathname, ids.join()]);
  return active;
}
