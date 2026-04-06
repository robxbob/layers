import type { ReactNode } from "react";

// type SelectContext<TCtx, TSelected> =

type TableComponentProps<TCtx, TSelected> = {
  target?: string;
  inner?: boolean;
  outer?: boolean;
  merge?: (ctx: any) => any;
} & (
  | {
      select?: (state: TCtx) => TSelected;
      render?: (ctx: NoInfer<TSelected>) => ReactNode;
      children?: never;
    }
  | {
      select?: never;
      render?: never;
      children?: ReactNode;
    }
);

export const Table =
  <TCtx,>() =>
  <TSelected,>({ select, render, children }: TableComponentProps<TCtx, TSelected>) => {
    console.log(select);
    return <div>Table From package</div>;
  };
