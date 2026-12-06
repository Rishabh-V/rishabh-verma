import { withBase } from "../utils/paths";

const i = (path: string) => withBase(path);

/** Local transparent brand marks (career timeline). */
export const companyMarks: Record<string, { icon: string; label: string }> = {
  Wayfair: {
    icon: i("/images/companies/wayfair-icon.svg"),
    label: "Wayfair",
  },
  Google: {
    icon: i("/images/companies/google.svg"),
    label: "Google",
  },
  Microsoft: {
    icon: i("/images/companies/microsoft.svg"),
    label: "Microsoft",
  },
};