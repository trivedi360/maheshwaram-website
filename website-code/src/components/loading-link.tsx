"use client";

import Link, { useLinkStatus } from "next/link";
import { type ComponentProps } from "react";
import { createPortal } from "react-dom";
import { BrandedLoader } from "./branded-loader";

function NavigationLoading() {
  const { pending } = useLinkStatus();

  return pending
    ? createPortal(<BrandedLoader placement="navigation" />, document.body)
    : null;
}

export function LoadingLink({ children, ...props }: ComponentProps<typeof Link>) {
  return (
    <Link {...props}>
      {children}
      <NavigationLoading />
    </Link>
  );
}
