import React from "react";

export interface StackProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  direction?: "row" | "col" | "row-reverse" | "col-reverse";
  spacing?: 0 | 1 | 2 | 3 | 4 | 6 | 8 | 10 | 12;
  align?: "start" | "center" | "end" | "stretch" | "baseline";
  justify?: "start" | "center" | "end" | "between" | "around" | "evenly";
  wrap?: boolean;
}

const directionMap = {
  row: "flex-row",
  col: "flex-col",
  "row-reverse": "flex-row-reverse",
  "col-reverse": "flex-col-reverse",
};

const spacingMap = {
  0: "gap-0",
  1: "gap-1",
  2: "gap-2",
  3: "gap-3",
  4: "gap-4",
  6: "gap-6",
  8: "gap-8",
  10: "gap-10",
  12: "gap-12",
};

const alignMap = {
  start: "items-start",
  center: "items-center",
  end: "items-end",
  stretch: "items-stretch",
  baseline: "items-baseline",
};

const justifyMap = {
  start: "justify-start",
  center: "justify-center",
  end: "justify-end",
  between: "justify-between",
  around: "justify-around",
  evenly: "justify-evenly",
};

export const Stack: React.FC<StackProps> = ({
  children,
  direction = "col",
  spacing = 4,
  align = "stretch",
  justify = "start",
  wrap = false,
  className = "",
  ...props
}) => {
  return (
    <div
      className={`flex ${directionMap[direction]} ${spacingMap[spacing]} ${alignMap[align]} ${justifyMap[justify]} ${wrap ? "flex-wrap" : "flex-nowrap"} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};