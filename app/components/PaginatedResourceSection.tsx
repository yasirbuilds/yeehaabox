import * as React from 'react';
import {Pagination} from '@shopify/hydrogen';

/**
 * <PaginatedResourceSection > is a component that encapsulate how the previous and next behaviors throughout your application.
 */
export function PaginatedResourceSection<NodesType>({
  connection,
  children,
  resourcesClassName,
}: {
  connection: {
    nodes: NodesType[];
    pageInfo: {
      hasNextPage: boolean;
      hasPreviousPage: boolean;
      startCursor?: string;
      endCursor?: string;
    };
  };
  children: React.FunctionComponent<{node: NodesType; index: number}>;
  resourcesClassName?: string;
}) {
  return (
    <Pagination connection={connection}>
      {({nodes, isLoading, PreviousLink, NextLink}) => {
        const resourcesMarkup = nodes.map((node, index) =>
          children({node, index}),
        );

        return (
          <div className="flex flex-col items-center gap-8">
            <div className={resourcesClassName}>{resourcesMarkup}</div>
            <div className="flex gap-4 justify-center">
              {/* {connection.pageInfo.hasPreviousPage && (
                <PreviousLink className="px-6 py-3 border hover:bg-gray-100">
                  {isLoading ? 'Loading...' : <span>Previous</span>}
                </PreviousLink>
              )} */}
              {connection.pageInfo.hasNextPage && (
                <NextLink className="px-6 py-3 border hover:bg-gray-100">
                  {isLoading ? 'Loading...' : <span>Load more</span>}
                </NextLink>
              )}
            </div>
          </div>
        );
      }}
    </Pagination>
  );
}
