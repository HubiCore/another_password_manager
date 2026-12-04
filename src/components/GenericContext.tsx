import React from "react"

export type GenericContextReturn<T> = [
  React.Provider<T>,
  () => T
];

export function createContext<T>(name: string): GenericContextReturn<T> {
  const Context = React.createContext<T | undefined>(undefined);
  Context.displayName = name;

  function useContext() {
    const context = React.useContext(Context);

    if (!context) {
      const error = new Error("useContext error");
      error.name = name + "Error";
      throw error;
    }

    return context;
  }

  return [
    Context.Provider,
    useContext
  ]
}