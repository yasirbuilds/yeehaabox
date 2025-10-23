import {useLoaderData, Link, MetaFunction} from '@remix-run/react';
import {type LoaderFunctionArgs} from '@shopify/remix-oxygen';
import {Image} from '@shopify/hydrogen';
import {seoData} from '~/lib/seoData';
import HeroSection from '~/components/sections/HeroSection';
import {COLLECTIONS_BY_CATEGORY_QUERY} from '~/lib/queries';

type CollectionFragment = {
  id: string;
  title: string;
  handle: string;
  image?: {
    id: string;
    url: string;
    altText?: string;
    width?: number;
    height?: number;
  };
};

export const links = ({params}: {params: any}) => {
  const category = params?.category;
  return category ? [
    {
      rel: 'canonical',
      href: `https://www.yeehaabox.com/categories/${category}`,
    },
  ] : [];
};

export const meta: MetaFunction<typeof loader> = ({data, params}) => {
  const category = params.category || '';
  const categoryTitle = category.charAt(0).toUpperCase() + category.slice(1);

  return [
    {title: `${categoryTitle} Collections | Yeehaa Box Australia`},
    {
      property: 'og:title',
      content: `${categoryTitle} Collections | Yeehaa Box Australia`,
    },
    {
      name: 'description',
      content: `Browse our ${categoryTitle} collections at Yeehaa Box Australia. Quality products with fast nationwide shipping.`,
    },
    {property: 'og:image', content: seoData.categoryPage.image},
    {property: 'og:image:width', content: '1200'},
    {property: 'og:image:height', content: '630'},
    {
      property: 'og:image:alt',
      content: `Yeehaa Box ${categoryTitle} Collections`,
    },
  ];
};

export async function loader(args: LoaderFunctionArgs) {
  const {params} = args;
  const category = params.category;

  if (!category || !['pets', 'furniture', 'fitness'].includes(category)) {
    throw new Response('Category not found', {status: 404});
  }

  // Await the critical data required to render initial state of the page
  const criticalData = await loadCriticalData({...args, category});

  return {...criticalData, category};
}

/**
 * Load data necessary for rendering content above the fold. This is the critical data
 * needed to render the page. If it's unavailable, the whole page should 400 or 500 error.
 */
async function loadCriticalData({
  context,
  category,
}: LoaderFunctionArgs & {category: string}) {
  const [{collections}] = await Promise.all([
    context.storefront.query(COLLECTIONS_BY_CATEGORY_QUERY, {
      variables: { first: 250 }, // Get all collections at once
    }),
  ]);

  // Filter collections by category metafield
  const filteredCollections = collections.nodes.filter(
    (node: any) =>
      node.categoryMetafield?.value ===
      category.charAt(0).toUpperCase() + category.slice(1),
  );

  return {collections: filteredCollections};
}

export default function CategoryCollections() {
  const {collections, category} = useLoaderData<typeof loader>();
  const categoryTitle = category.charAt(0).toUpperCase() + category.slice(1);

  // Get hero image based on category
  const getHeroImage = (cat: string) => {
    switch (cat) {
      case 'pets':
        return '/image/pet__cat.png';
      case 'fitness':
        return '/image/pet__fitness.png';
      case 'furniture':
        return '/image/pet__furniture.png';
      default:
        return '/Images/Shop_Hero.jpg';
    }
  };

  // Get heading based on category
  const getCategoryHeading = (cat: string) => {
    switch (cat) {
      case 'furniture':
        return 'Modern & Affordable Furniture for Every Australian Home';
      case 'fitness':
        return 'Shop Premium Fitness Gear & Gym Equipment in Australia';
      case 'pets':
        return 'Pet Supplies, Food & Toys Your Furry Friends Will Love';
      default:
        return `${categoryTitle} Categories`;
    }
  };
  // Get heading based on category
  const getCategoryHead = (cat: string) => {
    switch (cat) {
      case 'furniture':
        return 'Furniture';
      case 'fitness':
        return 'Fitness';
      case 'pets':
        return 'Pets';
      default:
        return `${categoryTitle} Categories`;
    }
  };

  // Get content description based on category
  const getCategoryContent = (cat: string) => {
    switch (cat) {
      case 'furniture':
        return 'Browse sofas, dining sets, beds, and storage designed to suit every lifestyle. With timeless designs and durable finishes, Yeehaa Box brings style and comfort to your space.';
      case 'fitness':
        return "Discover home gym essentials, strength training equipment, activewear, and supplements that power your fitness journey. From beginners to athletes, Yeehaa Box helps you train smarter.";
      case 'pets':
        return 'From nutritious pet food and cozy beds to playful toys and grooming essentials, Yeehaa Box is your one-stop shop for happy, healthy pets.';
      default:
        return `Explore our ${cat} collections featuring quality products with fast Australia-wide shipping.`;
    }
  };

  return (
    <>
      {/* <HeroSection
        heading={getCategoryHead(category)}
        backgroundImage=""
      height='md:h-[400px] h-[300px]'
      /> */}

      <div className='h-[200px] flex flex-col gap-4 items-center justify-center'>
        <h1 className='md:text-6xl text-3xl text-[#F5A759]'>
          {getCategoryHead(category)}
        </h1>
        <p>{getCategoryContent(category)}</p>
      </div>

      {/* Category Content Section */}
      {collections?.nodes?.length > 0 ? (
        <div className="max-w-4xl mx-auto text-center mt-12 px-4 md:px-0">
          <p className="text-gray-700 text-lg leading-relaxed">
            {getCategoryContent(category)}
          </p>
        </div>
      ) : null}

      <div className="py-12 px-4 md:px-16">
        <div className="collections">
          {collections && collections.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6">
              {collections.map((collection: CollectionFragment, index: number) => (
                <CollectionItem
                  key={collection.id}
                  collection={collection}
                  index={index}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">
                No {category} collections found at the moment.
              </p>
              <Link
                to="/categories"
                className="inline-block mt-4 bg-[#F5A759] py-3 px-6 cursor-pointer rounded-full font-semibold text-black/80 hover:bg-[#E6965A] transition-colors"
              >
                Browse All Categories
              </Link>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

function CollectionItem({
  collection,
  index,
}: {
  collection: CollectionFragment;
  index: number;
}) {
  return (
    <Link
      className="collection-item mb-6"
      key={collection.id}
      to={`/collections/${collection.handle}`}
      prefetch="intent"
    >
      <div className="border border-[#DEDEDE] p-4 h-[360px] flex items-center justify-center overflow-hidden">
        {collection?.image && (
          <Image
            alt={collection.image.altText || collection.title}
            data={collection.image}
            className="object-contain w-full h-full max-w-full max-h-[360px]"
            loading={index < 3 ? 'eager' : undefined}
          />
        )}
      </div>
      <h4 className="md:text-xl text-lg font-semibold text-[#171414] mb-1 uppercase mt-3 text-center">
        {collection.title}
      </h4>
    </Link>
  );
}
