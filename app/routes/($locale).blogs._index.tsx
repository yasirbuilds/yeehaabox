import {type LoaderFunctionArgs} from '@shopify/remix-oxygen';
import {Link, useLoaderData, type MetaFunction} from '@remix-run/react';
import {getPaginationVariables} from '@shopify/hydrogen';
import {PaginatedResourceSection} from '~/components/PaginatedResourceSection';
import HeroSection from '~/components/sections/HeroSection';
import {Image} from '@shopify/hydrogen';
import { seoData, getGoogleVerification } from '~/lib/seoData';

export const links = () => {
  return [
    {
      rel: 'canonical',
      href: 'https://www.yeehaabox.com/blogs',
    },
  ];
};

export const meta: MetaFunction = () => {
  return [
    {title: seoData.blogPage.title},
    getGoogleVerification(),
    {
      property: 'og:title',
      content: seoData.blogPage.title,
    },
    {
      name: 'description',
      content: seoData.blogPage.description,
    },
    {property: 'og:image', content: seoData.blogPage.image},
    {property: 'og:image:width', content: '1200'},
    {property: 'og:image:height', content: '630'},
    {property: 'og:image:alt', content: 'YeehaaBox Blog – Train Smarter, Fight Harder'},
  ];
};

export async function loader(args: LoaderFunctionArgs) {
  // Start fetching non-critical data without blocking time to first byte
  const deferredData = loadDeferredData(args);

  // Await the critical data required to render initial state of the page
  const criticalData = await loadCriticalData(args);

  return {...deferredData, ...criticalData};
}

/**
 * Load data necessary for rendering content above the fold. This is the critical data
 * needed to render the page. If it's unavailable, the whole page should 400 or 500 error.
 */
async function loadCriticalData({context, request}: LoaderFunctionArgs) {
  const paginationVariables = getPaginationVariables(request, {
    pageBy: 10,
  });

  const [{blogs}] = await Promise.all([
    context.storefront.query(BLOGS_QUERY, {
      variables: {
        ...paginationVariables,
      },
    }),
    // Add other queries here, so that they are loaded in parallel
  ]);

  return {blogs};
}

/**
 * Load data for rendering content below the fold. This data is deferred and will be
 * fetched after the initial page load. If it's unavailable, the page should still 200.
 * Make sure to not throw any errors here, as it will cause the page to 500.
 */
function loadDeferredData({context}: LoaderFunctionArgs) {
  return {};
}

export default function Blogs() {
  const {blogs} = useLoaderData<typeof loader>();

  return (
    <div>
      <HeroSection
        heading="Blogs"
        backgroundImage="/Images/Blog_H.webp"
      />
      <div className="md:py-20 py-10 px-4 md:px-16">
        <PaginatedResourceSection connection={blogs}>
          {({node: blog}) => (
            <div key={blog.handle} className="">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {blog.articles.nodes.map((article: any) => {
                  const publishedDate = new Intl.DateTimeFormat('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  }).format(new Date(article.publishedAt));

                  return (
                    <Link
                      key={article.handle}
                      prefetch="intent"
                      to={`/blogs/${blog.handle}/${article.handle}`}
                      className="group block overflow-hidden duration-300"
                    >
                      {article.image && (
                        <div className="flex items-center h-[320px]">
                          <Image
                            src={article.image.url}
                            alt={article.image.altText || article.title}
                            className="object-cover w-full h-full"
                          />
                        </div>
                      )}
                      <div className="mt-3">
                        <div className="text-sm flex items-center gap-5 mb-1">
                          <h4 className="font-semibold text-[#171414]">
                            {article.tags?.[0] || 'blog'}
                          </h4>
                          <div className="text-[#7F7979]">{publishedDate}</div>
                        </div>
                        <h3 className="mt-2 font-semibold text-lg transition-colors duration-300">
                          {article.title}
                        </h3>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          )}
        </PaginatedResourceSection>
      </div>
    </div>
  );
}

// NOTE: https://shopify.dev/docs/api/storefront/latest/objects/blog
const BLOGS_QUERY = `#graphql
  query Blogs(
    $country: CountryCode
    $endCursor: String
    $first: Int
    $language: LanguageCode
    $last: Int
    $startCursor: String
  ) @inContext(country: $country, language: $language) {
    blogs(
      first: $first,
      last: $last,
      before: $startCursor,
      after: $endCursor
    ) {
      pageInfo {
        hasNextPage
        hasPreviousPage
        startCursor
        endCursor
      }
      nodes {
        title
        handle
        articles(first: 100) {
          nodes {
            title
            handle
            contentHtml
            excerpt
            publishedAt
            tags
            author: authorV2 {
              name
            }
            image {
              url
              altText
            }
          }
        }
      }
    }
  }
` as const;
