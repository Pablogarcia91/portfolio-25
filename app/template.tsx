/// <reference types="react/canary" />
import { ViewTransition } from 'react';

// Remounts on every route change, so the page body gets a clean exit/enter while the
// header and footer (in the layout) stay put. Classes are styled in globals.css.
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition enter="page-enter" exit="page-exit" default="none">
      {children}
    </ViewTransition>
  );
}
