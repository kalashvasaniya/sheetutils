import type { GuidesCopy } from "../types.ts";
import { guidesA } from "./guides.a.ts";
import { guidesB } from "./guides.b.ts";

export const guides: GuidesCopy = { ...guidesA, ...guidesB };
