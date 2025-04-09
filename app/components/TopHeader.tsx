import {Marquee} from './Marquee';

export const TopHeader = () => {
  const promotionalTexts = [
    ' Free shipping for orders over $49',
    ' Free shipping for orders over $49',
    ' Free shipping for orders over $49',
    ' Free shipping for orders over $49',
  ];

  return (
    <Marquee>
      {promotionalTexts.map((text, index) => (
        <div key={index} className="inline-block px-4 text-sm font-medium">
          {text}
        </div>
      ))}
    </Marquee>
  );
};
