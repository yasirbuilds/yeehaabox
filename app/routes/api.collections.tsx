import {json, type LoaderFunctionArgs} from '@shopify/remix-oxygen';
import {HEADER_COLLECTIONS_QUERY} from '~/lib/queries';

export async function loader({context}: LoaderFunctionArgs) {
  const {collections} = await context.storefront.query(HEADER_COLLECTIONS_QUERY);
  return json({collections});
}
