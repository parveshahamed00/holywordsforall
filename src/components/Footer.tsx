import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-[#EEEEEE] bg-white">
      <div className="mx-auto max-w-[1280px] px-4 py-8 text-center sm:px-6 lg:px-8">
        <p className="font-sans text-sm text-[#666666]">
          Made with love ❤️ for all mankind by{' '}
          <a
            href="mailto:parveshahamed00@gmail.com"
            className="font-medium text-[#202124] underline decoration-[#CCCCCC] underline-offset-4 transition-colors hover:decoration-[#202124] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#202124]"
          >
            Parvesh
          </a>
        </p>
      </div>
    </footer>
  );
};
