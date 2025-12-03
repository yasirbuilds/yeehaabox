import {useLoaderData, Link, MetaFunction} from '@remix-run/react';
import {type LoaderFunctionArgs} from '@shopify/remix-oxygen';
import {Image} from '@shopify/hydrogen';
import {seoData, getGoogleVerification} from '~/lib/seoData';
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

export const meta: MetaFunction<typeof loader> = ({data, params}) => {
  const category = params.category || '';
  const categoryTitle = category.charAt(0).toUpperCase() + category.slice(1);

  // Get category-specific image
  const getCategoryImage = (cat: string) => {
    switch (cat) {
      case 'pets':
        return seoData.categoryPage.pets;
      case 'furniture':
        return seoData.categoryPage.furniture;
      case 'fitness':
        return seoData.categoryPage.fitness;
      default:
        return seoData.categoryPage.image;
    }
  };

  return [
    {title: `${categoryTitle} Collections | Yeehaa Box Australia`},
    getGoogleVerification(),
    {
      rel: 'canonical',
      href: `https://www.yeehaabox.com/categories/${category}`,
    },
    {
      property: 'og:title',
      content: `${categoryTitle} Collections | Yeehaa Box Australia`,
    },
    {
      name: 'description',
      content: `Browse our ${categoryTitle} collections at Yeehaa Box Australia. Quality products with fast nationwide shipping.`,
    },
    {property: 'og:image', content: getCategoryImage(category)},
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
      variables: {first: 250}, // Get all collections at once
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
        return '[Yeehaabox](https://www.yeehaabox.com/) is an Australian based company that offers furniture of high quality to any kind of home. We have created our collection in a way that it is comfortable, stylish, and functional. Furniture in Australia product is practical To make your home beautiful, practical and lasting. Start with our modern sofas, manufactured to be comfortable and good. All the sofas are supportive and durable in their upholstery to use day in day out. You need either a two-seater in a small apartment or a sectional in a large family room, Yeehaabox will help you find the right fit. Redesign your table with our beautiful dinner tables. We apply hard materials and simple designs that fit in any setting. People are brought together with the help of the tables - whether it is family dinners, or weekend get-togethers or evenings alone. Relax in our comfortable recliners that combine sophisticated design with comfort in everyday life. Every recliner offers your backrest and the best place when you want to rest after a busy day. The materials also undergo stress tests to ensure the longevity of the products so that you have years of uninterrupted usage. Relax in our choice of solid beds. We produce high quality, trendy and practical beds at Yeehaabox. All the bed frames are equipped with modern mattresses and suit various bedroom styles. We have designed our plans to bring the right balance between comfort, functionality and affordability.';
      case 'fitness':
        return 'Yeehaabox has a broad portfolio of the necessary fitness accessories with the aim of making you create the ideal home gym in Australia. As an amateur or an experienced sports person, our goods help you in all aspects of training and being safe. Our assortment consists of balls, barbells, and sticks to be used in the strength training, as well as belts and bands to offer support during exercises. Use good [boxing gloves](https://www.yeehaabox.com/collections/boxing-gloves), chest protectors, groin protectors, mouth guards and head protectors. To be on the safer side, we also sell hand wraps, shin and instep protectors, and pads so that we cover everything during intensive training. Your training area should be equipped with handy tools such as [plyo boxes](https://www.yeehaabox.com/collections/plyo-boxes), punch bags, and held pillow bags to make your agility and striking power better. Arrange your equipment effectively with strong racks that should be used to store your weights and other equipment. We have compression socks, rash guards, singlets and T-shirts and shorts that fit well in males and maintain their usefulness to allow them to go wherever they want to. The broad assortment of Yeehaabox gives you the opportunity to furnish your home gym with high quality products that are reliable and useful to the Australian fitness lovers. Smart, safer and happier with your fitness with Yeehaabox, your partner in all fitness gear in Australia.';
      case 'pets':
        return 'Yeehaabox will be a primary source of pet supplies in Australia. We have fun toys that make your pets active and engaged and comfortable pet beds that allow the pet to rest and sleep. We also come with long lasting [collars and leads](https://www.yeehaabox.com/collections/collars-leads) which make walks safe and comfortable. To ensure good eating habits, son and daughter, browse our selection of feeders, bowls, and feeders that are made of materials that are pet-friendly to facilitate feeding time. Yeehaabox is a mix of quality and convenience that will make you have quality pet products. No matter the size or breed of the pet, our assortment will satisfy the needs of the playful toys, cozy beds, or convenient feeding supplies. You can be sure when you shop with [Yeehaabox](https://www.yeehaabox.com/) that the goods are reasonably priced and of high quality to help your pets live a healthy life in Australia.';
      default:
        return `Explore our ${cat} collections featuring quality products with fast Australia-wide shipping.`;
    }
  };

  // Parse markdown-style links and render as React elements
  const renderContentWithLinks = (content: string) => {
    const parts = [];
    const linkRegex = /\[([^\]]+)\]\(([^)]+)\)/g;
    let lastIndex = 0;
    let match;

    while ((match = linkRegex.exec(content)) !== null) {
      // Add text before the link
      if (match.index > lastIndex) {
        parts.push(content.substring(lastIndex, match.index));
      }

      // Add the link
      const [fullMatch, linkText, url] = match;
      parts.push(
        <Link
          key={match.index}
          to={url.replace('https://www.yeehaabox.com', '')}
          className="!text-[#F5A759] !hover:text-[#E6965A] underline font-semibold transition-colors"
        >
          {linkText}
        </Link>,
      );

      lastIndex = match.index + fullMatch.length;
    }

    // Add remaining text
    if (lastIndex < content.length) {
      parts.push(content.substring(lastIndex));
    }

    return parts.length > 0 ? parts : content;
  };

  return (
    <>
      {/* <HeroSection
        heading={getCategoryHead(category)}
        backgroundImage=""
      height='md:h-[400px] h-[300px]'
      /> */}

      <div className="md:max-w-11/12 mx-auto px-4 text-center pt-12 flex flex-col gap-4 items-center justify-center">
        <h1 className="md:text-6xl text-3xl text-[#F5A759]">
          {getCategoryHead(category)}
        </h1>
        <p className="text-gray-700 text-sm md:text-lg leading-relaxed">
          {renderContentWithLinks(getCategoryContent(category))}
        </p>
      </div>

      <div className="py-12 px-4 md:px-16">
        <div className="collections">
          {collections && collections.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6">
              {collections.map(
                (collection: CollectionFragment, index: number) => (
                  <CollectionItem
                    key={collection.id}
                    collection={collection}
                    index={index}
                  />
                ),
              )}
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
