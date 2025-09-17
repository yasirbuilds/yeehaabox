
import {seoData} from '~/lib/seoData';
import HeroSection from '~/components/sections/HeroSection';
import { Link, MetaFunction } from '@remix-run/react';

const categoriesData = [
  {
    image: '/image/Home_Hero_3.jpg',
    name: 'Furniture',
    to: '/categories/furniture',
  },
  {
    image: '/image/fitness_cat.jpg',
    name: 'Fitness',
    to: '/categories/fitness',
  },
  {image: '/image/pet_cat.jpg', name: 'Pets', to: '/categories/pets'},
];

export const meta: MetaFunction = () => {
  return [
    {title: seoData.categoryPage.title},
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
      <HeroSection heading="All Categories" backgroundImage="/Images/Shop_Hero.jpg" />

      <div className="md:mx-10 mx-5 grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 py-12">
        {categoriesData.map((category, index) => (
          <Link
            className="collection-item mb-6 h-[400px]"
            key={index}
            to={`${category.to}`}
            prefetch="intent"
          >
            <div className="h-[380px] flex items-center justify-center overflow-hidden">
              <img
                alt={category.name}
                src={category.image}
                className="!object-cover w-full h-full !rounded-xl"
              />
            </div>
            <h4 className="md:text-xl text-lg font-semibold text-center">
              {category.name}
            </h4>
          </Link>
        ))}
      </div>
    </>
  );
}
