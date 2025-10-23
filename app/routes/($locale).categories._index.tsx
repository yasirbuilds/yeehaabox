
import {seoData, getGoogleVerification} from '~/lib/seoData';
import HeroSection from '~/components/sections/HeroSection';
import { Link, MetaFunction } from '@remix-run/react';

const categoriesData = [
  {
    image: '/image/Home_Hero_3.jpg',
    name: 'Furniture',
    to: '/categories/furniture',
  },
  {
    image: '/image/fitness_cat_.webp',
    name: 'Fitness',
    to: '/categories/fitness',
  },
  {image: '/image/pet_cat.jpg', name: 'Pets', to: '/categories/pets'},
];

export const links = () => {
  return [
    {
      rel: 'canonical',
      href: 'https://www.yeehaabox.com/categories',
    },
  ];
};

export const meta: MetaFunction = () => {
  return [
    {title: seoData.categoryPage.title},
    getGoogleVerification(),
    {
      property: 'og:title',
      content: seoData.categoryPage.title,
    },
    {
      name: 'description',
      content: seoData.categoryPage.description,
    },
    {property: 'og:image', content: seoData.categoryPage.image},
    {property: 'og:image:width', content: '1200'},
    {property: 'og:image:height', content: '630'},
    {property: 'og:image:alt', content: seoData.about.title},
  ];
};

// --- Main Component ------------------------------------------------
export default function Categories() {
  return (
    <>
      <HeroSection heading="All Categories" backgroundImage="/image/Shop_Hero_.webp"
      height='md:h-[500px] h-[300px]'
      />

      <div className="py-12 px-4 md:px-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          {categoriesData.map((category, index) => (
            <Link
              className="collection-item mb-6"
              key={index}
              to={`${category.to}`}
              prefetch="intent"
            >
              <div 
                className="border border-[#DEDEDE] md:h-[400px] h-[300px] rounded-lg bg-cover bg-center bg-no-repeat"
                style={{backgroundImage: `url(${category.image})`}}
              >
              </div>
              <h4 className="md:text-xl text-lg font-semibold text-[#171414] mb-1 mt-3 text-center">
                {category.name}
              </h4>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
