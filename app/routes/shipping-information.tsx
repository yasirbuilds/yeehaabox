import {type LoaderFunctionArgs} from '@shopify/remix-oxygen';
import {Link, useLoaderData, type MetaFunction} from '@remix-run/react';
import HeroSection from '~/components/sections/HeroSection';

export const meta: MetaFunction<typeof loader> = ({data}) => {
  return [
    {title: `Shipping Information | Yeehaa Box | ${data?.policy.title ?? ''}`},
    {
      name: 'description',
      content: data?.policy.body
        ? `${data.policy.body.substring(0, 160)}...`
        : 'Shipping Information for Yeehaa Box - Learn about our shipping methods, rates, and delivery times.',
    },
  ];
};

export async function loader({context}: LoaderFunctionArgs) {
  const data = await context.storefront.query(POLICY_CONTENT_QUERY, {
    variables: {
      privacyPolicy: false,
      shippingPolicy: true,
      termsOfService: false,
      refundPolicy: false,
      language: context.storefront.i18n?.language,
    },
  });

  const policy = data.shop?.shippingPolicy;

  if (!policy) {
    throw new Response('Shipping Policy not found', {status: 404});
  }

  return {policy};
}

export default function ShippingInformation() {
  const {policy} = useLoaderData<typeof loader>();

  return (
    <div className="shipping-information">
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

