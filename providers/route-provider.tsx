"use client";

import { usePathname, useRouter } from "next/navigation";
import { RouterProvider as AriaRouterProvider } from "react-aria-components";
import type { PropsWithChildren } from "react";

export function RouteProvider({ children }: PropsWithChildren) {
    const router = useRouter();
    const pathname = usePathname();

    return (
        <AriaRouterProvider 
            navigate={(path) => router.push(path as string)}
            useHref={(href) => href as string}
        >
            {children}
        </AriaRouterProvider>
    );
}

