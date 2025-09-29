import {useLoaderData, Link, MetaFunction} from '@remix-run/react';
import {type LoaderFunctionArgs} from '@shopify/remix-oxygen';
import {getPaginationVariables, Image} from '@shopify/hydrogen';
import {seoData} from '~/lib/seoData';
import HeroSection from '~/components/sections/HeroSection';
import {PaginatedResourceSection} from '~/components/PaginatedResourceSection';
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

export const meta: MetaFunction<typeof loader> = ({data, params}) => {
  const category = params.category || '';
  const categoryTitle = category.charAt(0).toUpperCase() + category.slice(1);

  return [
    {title: `${categoryTitle} Collections | YeehaaBox Australia`},
    {
      property: 'og:title',
      content: `${categoryTitle} Collections | YeehaaBox Australia`,
    },
    {
      name: 'description',
      content: `Browse our ${categoryTitle} collections at YeehaaBox Australia. Quality products with fast nationwide shipping.`,
    },
    {property: 'og:image', content: seoData.categoryPage.image},
    {property: 'og:image:width', content: '1200'},
    {property: 'og:image:height', content: '630'},
    {
      property: 'og:image:alt',
      content: `YeehaaBox ${categoryTitle} Collections`,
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
  request,
  category,
}: LoaderFunctionArgs & {category: string}) {
  const paginationVariables = getPaginationVariables(request, {
    pageBy: 100,
  });

  const [{collections}] = await Promise.all([
    context.storefront.query(COLLECTIONS_BY_CATEGORY_QUERY, {
      variables: paginationVariables,
    }),
  ]);

  // Filter collections by category metafield
  const filteredCollections = {
    ...collections,
    nodes: collections.nodes.filter(
      (node: any) =>
        node.categoryMetafield?.value ===
        category.charAt(0).toUpperCase() + category.slice(1),
    ),
  };

  return {collections: filteredCollections};
}

export default function CategoryCollections() {
  const {collections, category} = useLoaderData<typeof loader>();
  const categoryTitle = category.charAt(0).toUpperCase() + category.slice(1);

  // Get hero image based on category
  const getHeroImage = (cat: string) => {
    switch (cat) {
      case 'pets':
        return '/image/pet_cat.jpg';
      case 'fitness':
        return '/image/fitness_cat.jpg';
      case 'furniture':
        return '/image/Home_Hero_3.jpg';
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

  // Get content description based on category
  const getCategoryContent = (cat: string) => {
    switch (cat) {
      case 'furniture':
        return 'Transform your living space with our premium furniture collections. From stylish sofas and dining sets to space-saving storage solutions, we offer quality pieces that combine comfort, functionality, and modern design. Each item is carefully selected to complement Australian homes and lifestyles.';
      case 'fitness':
        return "Achieve your fitness goals with our comprehensive range of exercise equipment and accessories. Whether you're setting up a home gym or upgrading your workout routine, our collections feature everything from cardio machines to strength training equipment, designed to help you stay active and healthy.";
      case 'pets':
        return 'Pamper your beloved pets with our extensive range of quality supplies, nutritious food, and engaging toys. From essential care items to fun accessories, our pet collections are curated to keep your furry, feathered, or scaled friends happy, healthy, and entertained throughout their lives.';
      default:
        return `Explore our ${cat} collections featuring quality products with fast Australia-wide shipping.`;
    }
  };

  return (
    <>
      <HeroSection
        heading={getCategoryHeading(category)}
        backgroundImage={getHeroImage(category)}
      />

      {/* Category Content Section */}
      {collections?.nodes?.length > 0 ? (
        <div className="max-w-4xl mx-auto text-center mt-12">
          <p className="text-gray-700 text-lg leading-relaxed">
            {getCategoryContent(category)}
          </p>
        </div>
      ) : null}

      <div className="py-12 px-4 md:px-16">
        <div className="collections">
          {collections?.nodes?.length > 0 ? (
            <PaginatedResourceSection
              connection={collections}
              resourcesClassName="collections-gri grid xl:grid-cols-4 gap-4"
            >
              {({
                node: collection,
                index,
              }: {
                node: CollectionFragment;
                index: number;
              }) => (
                <CollectionItem
                  key={collection.id}
                  collection={collection}
                  index={index}
                />
              )}
            </PaginatedResourceSection>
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
      <div className="border border-[#DEDEDE] p-4 h-[400px] flex items-center justify-center overflow-hidden">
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
