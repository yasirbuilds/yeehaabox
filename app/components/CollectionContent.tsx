import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '~/components/ui/Accordion';

interface FAQ {
  question: string;
  answer: string;
}

interface CollectionContentProps {
  collection: any;
}

export default function CollectionContent({collection}: CollectionContentProps) {
  const richTextContent = collection?.descriptionHtml;
  let faqs: FAQ[] = [];

  try {
    if (collection?.faqs?.value) {
      faqs = JSON.parse(collection.faqs.value);
    }
  } catch (e) {
    console.error('Error parsing FAQs:', e);
  }

  // Don't render if no content is available
  if (!richTextContent && faqs.length === 0) {
    return null;
  }

  return (
    <div className="mt-16 mb-12 max-w-5xl">
      {/* Rich Text Content */}
      {richTextContent && (
        <div
          className="collection-content mb-12 text-gray-700 leading-relaxed"
          dangerouslySetInnerHTML={{__html: richTextContent}}
        />
      )}

      {/* FAQs Accordion */}
      {faqs.length > 0 && (
        <div className="mt-16">
          <h2 className="text-2xl md:text-3xl font-bold text-[#171414] !mb-10">
            Frequently Asked Questions
          </h2>
          <Accordion type="single" collapsible className="w-full" defaultValue="faq-0">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`faq-${index}`}>
                <AccordionTrigger className="text-left text-lg font-semibold">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-gray-700 leading-relaxed">
                  <div dangerouslySetInnerHTML={{__html: faq.answer}} />
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      )}
    </div>
  );
}
