import {useEffect} from 'react';
import {useLocation} from '@remix-run/react';

/**
 * Error boundary and link monitoring utility
 * This component helps identify and prevent broken links
 */

interface LinkMonitorProps {
  onBrokenLink?: (url: string, error: Error) => void;
}

export function LinkMonitor({onBrokenLink}: LinkMonitorProps = {}) {
  const location = useLocation();

  useEffect(() => {
    // Monitor for broken images
    const images = document.querySelectorAll('img');
    images.forEach((img) => {
      img.addEventListener('error', (e) => {
        const target = e.target as HTMLImageElement;
        console.warn(`Broken image detected: ${target.src}`);
        
        // Replace with placeholder or default image
        if (target.src.includes('/Images/')) {
          target.src = '/Images/placeholder.png';
          target.alt = 'Image not available';
        }
        
        onBrokenLink?.(target.src, new Error('Image failed to load'));
      });
    });

    // Monitor for broken links
    const links = document.querySelectorAll('a[href]');
    links.forEach((link) => {
      const href = link.getAttribute('href');
      if (href && href.startsWith('http')) {
        // Check external links
        fetch(href, {method: 'HEAD', mode: 'no-cors'})
          .catch((error) => {
            console.warn(`Potentially broken external link: ${href}`);
            onBrokenLink?.(href, error);
          });
      }
    });
  }, [location.pathname, onBrokenLink]);

  return null;
}

/**
 * Image component with error handling
 */
interface SafeImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackSrc?: string;
}

export function SafeImage({
  src,
  fallbackSrc = '/Images/placeholder.png',
  alt = 'Yeehaa Box Product',
  ...props
}: SafeImageProps) {
  const handleError = (e: React.SyntheticEvent<HTMLImageElement>) => {
    const target = e.target as HTMLImageElement;
    if (target.src !== fallbackSrc) {
      target.src = fallbackSrc;
      target.alt = alt || 'Image not available';
    }
  };

  return <img src={src} alt={alt} onError={handleError} {...props} />;
}

/**
 * Link component with validation
 */
interface SafeLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  to?: string;
  children: React.ReactNode;
}

export function SafeLink({to, href, children, ...props}: SafeLinkProps) {
  const url = to || href;
  
  // Validate URL
  if (!url) {
    console.warn('Link component missing URL');
    return <span {...props}>{children}</span>;
  }

  // Check for placeholder or invalid URLs
  if (url.includes('example.com') || url === '#' || url === '') {
    console.warn(`Placeholder or invalid link detected: ${url}`);
    return <span className="text-gray-400 cursor-not-allowed" {...props}>{children}</span>;
  }

  return (
    <a href={url} {...props}>
      {children}
    </a>
  );
}
