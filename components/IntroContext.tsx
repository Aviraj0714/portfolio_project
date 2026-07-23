"use client";

import { createContext, useContext, useState, ReactNode } from "react";

type IntroState = {
  /** True once the full-screen Loader has finished and faded out. */
  loaderDone: boolean;
  setLoaderDone: (v: boolean) => void;
};

const IntroContext = createContext<IntroState>({
  loaderDone: false,
  setLoaderDone: () => {},
});

export function IntroProvider({ children }: { children: ReactNode }) {
  const [loaderDone, setLoaderDone] = useState(false);
  return (
    <IntroContext.Provider value={{ loaderDone, setLoaderDone }}>
      {children}
    </IntroContext.Provider>
  );
}

export const useIntro = () => useContext(IntroContext);
