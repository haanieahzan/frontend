import { useNavigate } from "react-router";
import { ROUTES } from "@/app/router/pageRoutes";

/**
 * Returns a function with the same shape as the original prototype's
 * setPage(pageName: string) callback, so every existing page/sidebar/button
 * that calls setPage("quiz") etc. keeps working — it now performs a real
 * client-side navigation instead of a state flip.
 */
export function useGoTo() {
  const navigate = useNavigate();
  return (page: string) => {
    const path = ROUTES[page] ?? "/app/dashboard";
    navigate(path);
  };
}
