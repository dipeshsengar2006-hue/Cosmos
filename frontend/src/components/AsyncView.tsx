import type { ReactNode } from "react";
import type { AsyncState } from "../hooks/useAsync";
import { CosmicLoader } from "./ui";

type AsyncViewProps<T> = {
  state: AsyncState<T>;
  loading?: string;
  children: (data: T) => ReactNode;
};

export function AsyncView<T>({ state, loading = "Loading…", children }: AsyncViewProps<T>) {
  if (state.status === "loading") {
    return <CosmicLoader label={loading} />;
  }

  if (state.status === "error") {
    return (
      <p role="alert" className="py-6 text-sm text-red-600">
        Could not load data: {state.error.message}
      </p>
    );
  }

  return <>{children(state.data)}</>;
}
