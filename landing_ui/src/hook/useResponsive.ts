import { useState, useEffect } from 'react';

type Breakpoint = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'ultrawide';

export const useResponsive = (): {
  isMobile: boolean;
  isTablet: boolean;
  isDesktop: boolean;
  isUltrawide: boolean;
  breakpoint: Breakpoint;
} => {
  const [breakpoint, setBreakpoint] = useState<Breakpoint>('md');

  useEffect(() => {
    const handleResize = (): void => {
      const width = window.innerWidth;
      let newBreakpoint: Breakpoint = 'md';

      if (width < 640) newBreakpoint = 'xs';
      else if (width < 768) newBreakpoint = 'sm';
      else if (width < 1024) newBreakpoint = 'md';
      else if (width < 1280) newBreakpoint = 'lg';
      else if (width < 1440) newBreakpoint = 'xl';
      else if (width < 2560) newBreakpoint = '2xl';
      else newBreakpoint = 'ultrawide';

      setBreakpoint(newBreakpoint);
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return {
    isMobile: breakpoint === 'xs' || breakpoint === 'sm',
    isTablet: breakpoint === 'md',
    isDesktop: breakpoint === 'lg' || breakpoint === 'xl' || breakpoint === '2xl',
    isUltrawide: breakpoint === 'ultrawide',
    breakpoint,
  };
};