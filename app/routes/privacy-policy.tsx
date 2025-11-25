import {type LoaderFunctionArgs} from '@shopify/remix-oxygen';
import {Link, useLoaderData, type MetaFunction} from '@remix-run/react';
import HeroSection from '~/components/sections/HeroSection';

export const meta: MetaFunction<typeof loader> = ({data}) => {
  return [
    {title: `Privacy Policy | Yeehaa Box | ${data?.policy.title ?? ''}`},
    {
      name: 'description',
      content: data?.policy.body
        ? `${data.policy.body.substring(0, 160)}...`
        : 'Privacy Policy for Yeehaa Box - Learn how we collect, use, and protect your personal information.',
    },
  ];
};

export async function loader({context}: LoaderFunctionArgs) {
  const data = await context.storefront.query(POLICY_CONTENT_QUERY, {
    variables: {
      privacyPolicy: true,
      shippingPolicy: false,
      termsOfService: false,
      refundPolicy: false,
      language: context.storefront.i18n?.language,
    },
  });

  const policy = data.shop?.privacyPolicy;

  if (!policy) {
    throw new Response('Privacy Policy not found', {status: 404});
  }

  return {policy};
}

export default function PrivacyPolicy() {
  const {policy} = useLoaderData<typeof loader>();

  return (
    <div className="privacy-policy">
      {/* <HeroSection
        heading={policy.title}
        backgroundImage="/Images/Ab_h.jpg"
      />
      <br />
      <br /> */}
      <div className="px-4 md:px-32 pb-20">
        {/* <div className="mb-10">
          <Link to="/">
            <button className="uppercase bg-[#F5A759] text-white py-3 md:w-[200px] w-[160px] cursor-pointer">
              Back to Home
            </button>
          </Link>
        </div>
        <br /> */}
        <h1>{policy.title}</h1>
        <div className="policy" dangerouslySetInnerHTML={{__html: policy.body}} />
      </div>
    </div>
  );
}

const POLICY_CONTENT_QUERY = `#graphql
  fragment Policy on ShopPolicy {
    body
    handle
    id
    title
    url
  }
  query Policy(
    $country: CountryCode
    $language: LanguageCode
    $privacyPolicy: Boolean!
    $refundPolicy: Boolean!
    $shippingPolicy: Boolean!
    $termsOfService: Boolean!
  ) @inContext(language: $language, country: $country) {
    shop {
      privacyPolicy @include(if: $privacyPolicy) {
        ...Policy
      }
      shippingPolicy @include(if: $shippingPolicy) {
        ...Policy
      }
      termsOfService @include(if: $termsOfService) {
        ...Policy
      }
      refundPolicy @include(if: $refundPolicy) {
        ...Policy
      }
    }
  }
` as const;

