import {defer, type LoaderFunctionArgs} from '@shopify/remix-oxygen';
import {useLoaderData, type MetaFunction} from '@remix-run/react';
import HeroSection from '~/components/sections/HeroSection';

export const links = ({data}: {data: any}) => {
  const blogHandle = data?.article?.blog?.handle;
  const articleHandle = data?.article?.handle;
  return blogHandle && articleHandle ? [
    {
      rel: 'canonical',
      href: `https://www.yeehaabox.com/blogs/${blogHandle}/${articleHandle}`,
    },
  ] : [];
};

export const meta: MetaFunction<typeof loader> = ({data}) => {
  return [{title: `Yeehaa Box | ${data?.article.title ?? ''} article`}];
};

export async function loader(args: LoaderFunctionArgs) {
  // Start fetching non-critical data without blocking time to first byte
  const deferredData = loadDeferredData(args);

  // Await the critical data required to render initial state of the page
  const criticalData = await loadCriticalData(args);

  return defer({...deferredData, ...criticalData});
}

/**
 * Load data necessary for rendering content above the fold. This is the critical data
 * needed to render the page. If it's unavailable, the whole page should 400 or 500 error.
 */
async function loadCriticalData({context, params}: LoaderFunctionArgs) {
  const {blogHandle, articleHandle} = params;

  if (!articleHandle || !blogHandle) {
    throw new Response('Not found', {status: 404});
  }

  const [{blog}] = await Promise.all([
    context.storefront.query(ARTICLE_QUERY, {
      variables: {blogHandle, articleHandle},
    }),
    // Add other queries here, so that they are loaded in parallel
  ]);

  if (!blog?.articleByHandle) {
    throw new Response(null, {status: 404});
  }

  const article = blog.articleByHandle;

  return {article};
}

/**
 * Load data for rendering content below the fold. This data is deferred and will be
 * fetched after the initial page load. If it's unavailable, the page should still 200.
 * Make sure to not throw any errors here, as it will cause the page to 500.
 */
function loadDeferredData({context}: LoaderFunctionArgs) {
  return {};
}

export default function Article() {
  const {article} = useLoaderData<typeof loader>();
  const {title, image, contentHtml, author} = article;

  const publishedDate = new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(new Date(article.publishedAt));

  return (
    <div>
      <HeroSection backgroundImage={image?.url} />

      <div className="relative bottom-32 bg-white rounded-lg shadow md:w-7/12 w-10/12 mx-auto flex flex-col items-center md:py-6 py-4 px-4">
        <div className="flex gap-2 mt-4 flex-wrap justify-center mb-4">
          {article.tags.length > 0 ? (
            article.tags.map((tag: string) => (
              <span
                key={tag}
                className="text-sm text-white bg-[#F5A759] px-4 py-1"
              >
                {tag}
              </span>
            ))
          ) : (
            <span className="text-sm text-white bg-[#F5A759] px-4 py-1">blog</span>
          )}
        </div>
        <h1 className="font-bold md:text-5xl text-center text-2xl">{title}</h1>

        <h4 className="mt-5">
          {author?.name} &middot;{' '}
          <span className="text-[#8B8686]">{publishedDate}</span>
        </h4>
      </div>
      <div className="px-4 md:px-16 relative -top-20">
        <div dangerouslySetInnerHTML={{__html: contentHtml}} className="blog" />
      </div>
    </div>
  );
}

// NOTE: https://shopify.dev/docs/api/storefront/latest/objects/blog#field-blog-articlebyhandle
const ARTICLE_QUERY = `#graphql
  query Article(
    $articleHandle: String!
    $blogHandle: String!
    $country: CountryCode
    $language: LanguageCode
  ) @inContext(language: $language, country: $country) {
    blog(handle: $blogHandle) {
      articleByHandle(handle: $articleHandle) {
        title
        contentHtml
        publishedAt
        tags
        author: authorV2 {
          name
        }
        image {
          id
          altText
          url
          width
          height
        }
        seo {
          description
          title
        }
      }
    }
  }
` as const;
