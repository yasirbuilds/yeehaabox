import {Link} from '@remix-run/react';
import {Image} from '@shopify/hydrogen';

export const Logo = () => {
  return (
    <Link to="/">
      <Image className="logo-width" src="/Images/Logo.png" alt="Marias logo" width={260} height={160} />
    </Link>
  );
};
