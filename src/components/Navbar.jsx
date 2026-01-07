import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import ThemeToggle from './ThemeToggle';

export default function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const location = useLocation();

    const isActive = (path) => location.pathname === path;

    return (
        <header className="sticky top-0 z-50 w-full border-b border-[#e5e8e5] dark:border-[#2a382e] bg-white/90 dark:bg-[#112115]/90 backdrop-blur-md">
            <div className="px-4 md:px-10 py-3 flex items-center justify-between max-w-[1280px] mx-auto w-full">
                <div className="flex items-center gap-2 text-[#111813] dark:text-white">
                    <Link to="/" className="flex items-center gap-2">
                        <div className="size-8 text-primary">
                            <svg className="w-full h-full" fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                                <path clipRule="evenodd" d="M24 4H6V17.3333V30.6667H24V44H42V30.6667V17.3333H24V4Z" fill="currentColor" fillRule="evenodd"></path>
                            </svg>
                        </div>
                        <h2 className="text-xl font-bold tracking-tight">KodeKu</h2>
                    </Link>
                </div>
                <div className="hidden md:flex items-center gap-8">
                    <Link to="/" className={`text-sm font-medium transition-colors ${isActive('/') ? 'text-primary' : 'hover:text-primary'}`}>Home</Link>
                    <Link to="/pricing" className={`text-sm font-medium transition-colors ${isActive('/pricing') ? 'text-primary' : 'hover:text-primary'}`}>Pricing</Link>
                    <Link to="/portfolio" className={`text-sm font-medium transition-colors ${isActive('/portfolio') ? 'text-primary' : 'hover:text-primary'}`}>Portfolio</Link>
                </div>
                <div className="flex items-center gap-3">
                    <ThemeToggle />
                    <a
                        href="https://wa.me/6285755812348?text=Halo%20KodeKu,%20saya%20tertarik%20untuk%20memesan%20website."
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hidden sm:flex h-10 px-5 items-center justify-center rounded-lg bg-primary hover:bg-green-400 text-[#111813] text-sm font-bold transition-all shadow-sm hover:shadow-md cursor-pointer"
                    >
                        Order Now
                    </a>
                    {/* Mobile Menu Icon */}
                    <button className="md:hidden p-2 text-[#111813] dark:text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                        <span className="material-symbols-outlined">menu</span>
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {isMenuOpen && (
                <div className="md:hidden absolute top-full left-0 w-full bg-white dark:bg-background-dark border-b border-[#e5e8e5] dark:border-[#2a382e] p-4 flex flex-col gap-4 shadow-lg">
                    <Link to="/" className="text-sm font-medium hover:text-primary transition-colors" onClick={() => setIsMenuOpen(false)}>Home</Link>
                    <Link to="/pricing" className="text-sm font-medium hover:text-primary transition-colors" onClick={() => setIsMenuOpen(false)}>Pricing</Link>
                    <Link to="/portfolio" className="text-sm font-medium hover:text-primary transition-colors" onClick={() => setIsMenuOpen(false)}>Portfolio</Link>
                    <a
                        href="https://wa.me/6285755812348?text=Halo%20KodeKu,%20saya%20tertarik%20untuk%20memesan%20website."
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex h-10 px-5 items-center justify-center rounded-lg bg-primary hover:bg-green-400 text-[#111813] text-sm font-bold transition-all shadow-sm hover:shadow-md w-full"
                    >
                        Order Now
                    </a>
                </div>
            )}
        </header>
    );
}
