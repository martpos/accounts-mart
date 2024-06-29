/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import { ReactNode, useEffect } from "react";

interface RenderProps {
  condition?: boolean | undefined | null;
  children?: ReactNode;
  failed?: ReactNode;
  fn?: () => void;
  dependencies?: any[];
}

export function Render(props: RenderProps) {
  const {
    children = "",
    condition = true,
    failed = null,
    fn,
    dependencies,
  } = props;

  useEffect(() => {
    fn && fn();
  }, dependencies);

  return condition ? children : failed;
}
