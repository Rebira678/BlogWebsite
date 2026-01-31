import Link from 'next/link';

export default function Footer() {
    return (
        <footer className="border-t border-gray-200 bg-white dark:bg-gray-950 dark:border-gray-800">
            <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
                <div className="flex flex-col items-center justify-between md:flex-row">
                    <div className="mb-4 md:mb-0">
                        <span className="text-lg font-bold text-gray-900 dark:text-gray-50">
                            Village<span className="text-indigo-600">Voice</span>
                        </span>
                        <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                            Your source for local news, politics, and events.
                        </p>
                    </div>
                    <div className="flex gap-x-6">
                        <Link href="/about" className="text-sm text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-50">
                            About
                        </Link>
                        <Link href="/contact" className="text-sm text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-50">
                            Contact
                        </Link>
                        <Link href="/privacy" className="text-sm text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-50">
                            Privacy Policy
                        </Link>
                    </div>
                </div>
                <div className="mt-8 border-t border-gray-200 pt-8 dark:border-gray-800">
                    <p className="text-center text-xs text-gray-400 dark:text-gray-500">
                        &copy; {new Date().getFullYear()} VillageVoice. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
}
