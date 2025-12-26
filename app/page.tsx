"use client";

import { Moon01, Sun } from "@untitledui/icons";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export default function Home() {
    const { theme, setTheme } = useTheme();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    const toggleTheme = () => {
        setTheme(theme === "light" ? "dark" : "light");
    };

    return (
        <main className="container mx-auto p-8" data-referenceid="home-page">
            <header className="mb-8" data-referenceid="home-header">
                <div className="flex items-center justify-between">
                    <h1 className="text-4xl font-bold" data-referenceid="home-title">
                        Welcome to Untitled UI + Next.js
                    </h1>
                    {mounted && (
                        <button
                            onClick={toggleTheme}
                            className="p-2 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                            aria-label="Toggle theme"
                            data-referenceid="theme-toggle"
                        >
                            {theme === "light" ? (
                                <Moon01 className="w-5 h-5" />
                            ) : (
                                <Sun className="w-5 h-5" />
                            )}
                        </button>
                    )}
                </div>
            </header>

            <section className="space-y-6" data-referenceid="home-content">
                <div className="p-6 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900" data-referenceid="setup-info">
                    <h2 className="text-2xl font-semibold mb-4" data-referenceid="setup-title">
                        Setup Complete! 🎉
                    </h2>
                    <p className="text-gray-600 dark:text-gray-400 mb-4" data-referenceid="setup-description">
                        Your Next.js app is now configured with Untitled UI. The following has been set up:
                    </p>
                    <ul className="list-disc list-inside space-y-2 text-gray-600 dark:text-gray-400" data-referenceid="setup-list">
                        <li>Next.js 16 with App Router</li>
                        <li>TypeScript configuration</li>
                        <li>Tailwind CSS v4.1 with Untitled UI theme</li>
                        <li>RouteProvider for React Aria Components</li>
                        <li>ThemeProvider for dark mode support</li>
                        <li>Inter font from Google Fonts</li>
                        <li>Untitled UI Icons package</li>
                    </ul>
                </div>

                <div className="p-6 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900" data-referenceid="next-steps">
                    <h2 className="text-2xl font-semibold mb-4" data-referenceid="next-steps-title">
                        Next Steps
                    </h2>
                    <p className="text-gray-600 dark:text-gray-400 mb-4" data-referenceid="next-steps-description">
                        To add Untitled UI components to your app:
                    </p>
                    <ol className="list-decimal list-inside space-y-2 text-gray-600 dark:text-gray-400" data-referenceid="next-steps-list">
                        <li>Visit the <a href="https://www.untitledui.com/react" className="text-blue-600 dark:text-blue-400 hover:underline" target="_blank" rel="noopener noreferrer" data-referenceid="untitled-ui-link">Untitled UI documentation</a></li>
                        <li>Browse the component library and copy/paste components you need</li>
                        <li>Add components to your <code className="bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded">components</code> directory</li>
                        <li>Import and use them in your pages</li>
                    </ol>
                </div>

                <div className="p-6 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900" data-referenceid="theme-demo">
                    <h2 className="text-2xl font-semibold mb-4" data-referenceid="theme-demo-title">
                        Dark Mode Demo
                    </h2>
                    <p className="text-gray-600 dark:text-gray-400" data-referenceid="theme-demo-description">
                        Click the theme toggle button in the header to switch between light and dark modes. The theme is managed by <code className="bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded">next-themes</code> and uses CSS variables for seamless transitions.
                    </p>
                </div>
            </section>
        </main>
    );
}







