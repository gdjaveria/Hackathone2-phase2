'use client';

import dynamic from 'next/dynamic';

// Dynamically import the client component with no SSR
const HeaderClient = dynamic(() => import('./HeaderClient'), {
  ssr: false
});

const Header = () => {
  return <HeaderClient />;
};

export default Header;