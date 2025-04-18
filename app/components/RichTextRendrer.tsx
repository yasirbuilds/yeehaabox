import React from 'react';

type TextNode = {
  type: 'text';
  value: string;
  bold?: boolean;
};

type RichTextChild = {
  type: 'paragraph' | 'text';
  children?: TextNode[];
  value?: string;
};

type RichTextProps = {
  content: RichTextChild[];
};

const RichTextRenderer: React.FC<RichTextProps> = ({content}) => {
  return (
    <div className="space-y-4 text-gray-800">
      {content.map((block, index) => {
        // Check if the block contains a table (HTML string)
        if (block.value && block.value.includes('<table')) {
          return (
            <div
              key={index}
              className="overflow-x-auto"
              dangerouslySetInnerHTML={{__html: block.value}}
            />
          );
        }

        // Render normal paragraphs
        if (block.type === 'paragraph' && block.children) {
          return (
            <p key={index} className="leading-relaxed">
              {block.children.map((child, idx) =>
                child.bold ? (
                  <strong key={idx}>{child.value}</strong>
                ) : (
                  <span key={idx}>{child.value}</span>
                ),
              )}
            </p>
          );
        }

        return null;
      })}
    </div>
  );
};

export default RichTextRenderer;
