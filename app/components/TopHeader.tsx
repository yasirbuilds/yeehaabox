import {Marquee} from './Marquee';

export const TopHeader = () => {
  const promotionalTexts = [
    'Elevate Your Training—Gear Up with Morgan Sports Australia!',
    'Quality Meets Performance—Train Harder, Last Longer!',
    'Your Fitness Journey Starts Here—Premium Equipment for Champions!',
  ];

  return (
    <Marquee>
      {promotionalTexts.map((text, index) => (
        <p key={index} className="inline-block px-4 text-sm font-medium">
          {text}
        </p>
      ))}
    </Marquee>
  );
};
