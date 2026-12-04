import { useLocation, useNavigate } from "react-router-dom";

// Scroll to a home-page section from anywhere (also from a project page)
export default function useGoTo() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  return (id) => {
    if (pathname === "/") document.getElementById(id)?.scrollIntoView();
    else navigate("/", { state: { scrollTo: id } });
  };
}
