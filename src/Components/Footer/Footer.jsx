import React from 'react';

const Footer = () => {
    return (
        <footer className="footer sm:footer-horizontal bg-neutral text-neutral-content items-center p-4 mt-auto">
            <aside className="grid-flow-col items-center">
                <svg
                    width="36"
                    height="36"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                    fillRule="evenodd"
                    clipRule="evenodd"
                    className="fill-current">
                    <path d="M22.672 15.226l-2.432.811..." />
                </svg>
                <div>
                    <p className="font-bold text-lg">HERO.IO</p>
                </div>
            </aside>

            <nav className="grid-flow-col gap-4 md:place-self-center md:justify-self-end">
                <a>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24"
                        viewBox="0 0 24 24" className="fill-current">
                        <path d="M24 4.557c-.883.392..." />
                    </svg>
                </a>
                <a>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24"
                        viewBox="0 0 24 24" className="fill-current">
                        <path d="M19.615 3.184c-3.604..." />
                    </svg>
                </a>
                <a>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24"
                        viewBox="0 0 24 24" className="fill-current">
                        <path d="M9 8h-3v4h3v12..." />
                    </svg>
                </a>
            </nav>
        </footer>
    );
};

export default Footer;
