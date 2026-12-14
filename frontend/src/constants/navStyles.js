export const NAV_BTN_BASE =
  "inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl text-sm whitespace-nowrap transition-colors";

export function getNavLinkClass(isActive) {
  return `${NAV_BTN_BASE} ${
    isActive
      ? "bg-slate-100 text-slate-900 font-semibold"
      : "text-slate-600 hover:text-slate-900 hover:bg-slate-100/80 font-medium"
  }`;
}

export function getMobileNavLinkClass(isActive) {
  return `flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-sm transition-colors ${
    isActive
      ? "bg-slate-900 text-white font-semibold"
      : "text-slate-700 hover:bg-slate-100 font-medium"
  }`;
}

export const NAV_ACTION_SECONDARY =
  `${NAV_BTN_BASE} font-semibold border border-slate-200 bg-white text-slate-700 hover:text-slate-900 hover:border-slate-300 hover:bg-slate-50`;

export const NAV_ACTION_PRIMARY =
  `${NAV_BTN_BASE} font-semibold bg-slate-900 text-white hover:bg-slate-800 shadow-xs`;
