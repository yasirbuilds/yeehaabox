import * as Accordion from '@radix-ui/react-accordion';
import {PRODUCT_INFORMATION_SECTION} from 'utils/data/productInformationSection';

const ProductInformationSection = ({
  descriptionHtml,
  category,
}: {
  descriptionHtml?: string;
  category?: string;
}) => {
  
  // Filter information based on category
  const filteredInformation = (() => {
    const categoryLower = category?.toLowerCase();
    
    if (categoryLower === 'furniture' || categoryLower === 'fitness' || categoryLower === 'pets') {
      // For Furniture and Fitness: remove "Free Delivery" (index 0), keep "Sustainable Resources" (index 1)
      return PRODUCT_INFORMATION_SECTION.rightSide.information.filter((_, index) => index !== 0);
    } else {
      // For other categories (Pets): remove "Sustainable Resources" (index 1)
      return PRODUCT_INFORMATION_SECTION.rightSide.information.filter((_, index) => index !== 1);
    }
  })();
  return (
    <section className="py-12 px-4 md:px-16">
      <div className="flex flex-col-reverse md:flex-row justify-between items-start gap-10">
        <div className="md:w-[73%] w-full">
          <Accordion.Root
            className="space-y-4"
            type="single"
            defaultValue="item-0"
            collapsible
          >
            {PRODUCT_INFORMATION_SECTION.leftSide.map((item, index) => (
              <Accordion.Item
                key={index}
                value={`item-${index}`}
                className="border-b border-[#C6C6C6] pb-5 overflow-hidden"
              >
                <Accordion.Header>
                  <Accordion.Trigger className="accordion-trigger group flex w-full justify-between items-center py-2">
                    <h3 className="text-xl">{item.label}</h3>
                    <div className="dropdown-icon transition-transform duration-300">
                      <img
                        src="/Images/Dropdown_Icon.svg"
                        alt="Dropdown_Icon"
                        className="w-5 h-5"
                      />
                    </div>
                  </Accordion.Trigger>
                </Accordion.Header>
                <Accordion.Content className="accordion-content overflow-hidden text-[#7F7979] pt-2 DMSans">
                  {index === 0 ? (
                    <div
                      dangerouslySetInnerHTML={{
                        __html: descriptionHtml || item.description,
                      }}
                      className="prod-desc"
                    />
                  ) : Array.isArray(item.description) ? (
                    <div className="space-y-4">
                      {item.description.map((deliveryItem, idx) => (
                        <div key={idx}>
                          <h4 className="font-semibold mb-2 text-black">{deliveryItem.title}</h4>
                          <p>{deliveryItem.text}</p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    item.description
                  )}
                </Accordion.Content>
              </Accordion.Item>
            ))}
          </Accordion.Root>
        </div>

        <div className="md:w-[27%] w-full">
          <div className="flex justify-between items-center mb-6">
            {filteredInformation.map(
              (item, index) => (
                <div
                  key={index}
                  className="flex flex-col justify-center items-center gap-2"
                >
                  <img src={item.image} alt="" className={index === 0 ? "w-8 h-8 opacity-70" : "w-10 h-10"} />
                  <h3 className={`md:text-xs text-center ${index === 0 ? "mt-1" : ""}`}>
                    {item.label}
                  </h3>
                </div>
              ),
            )}
          </div>
          <div className="flex items-center justify-center gap-5 bg-gray-50 p-5 my-6 rounded">
            <div>
              <img
                src={PRODUCT_INFORMATION_SECTION.rightSide.support.image}
                alt="Support_Icon"
                className="w-8 h-8"
              />
            </div>
            <div>
              <div className="flex gap-2 mb-1 items-center">
                <p className="text-gray-600 text-sm">
                  {PRODUCT_INFORMATION_SECTION.rightSide.support.label}
                </p>
                <a
                  href={`tel:${PRODUCT_INFORMATION_SECTION.rightSide.support.number}`}
                  className="font-semibold"
                >
                  {PRODUCT_INFORMATION_SECTION.rightSide.support.number}
                </a>
              </div>
              <p className="text-gray-500 text-xs">
                {PRODUCT_INFORMATION_SECTION.rightSide.support.day}
              </p>
            </div>
          </div>
          <div>
            <h3 className="md:text-sm font-medium mb-3">
              {PRODUCT_INFORMATION_SECTION.rightSide.checkout.label}
            </h3>
            <div className="flex gap-3 items-center">
              {PRODUCT_INFORMATION_SECTION.rightSide.checkout.images.map(
                (img, index) => (
                  <div key={index} className={` ${index === 4 ? 'bg-[#f4f4f4] border border-[#c6c6c6] rounded p-2' : ''} ${index === 5 ? 'bg-[#f4f4f4] border border-[#c6c6c6] rounded py-3 px-1' : ''}`}>
                    <img src={img} alt="Cards" className="w-12 h-auto" />
                  </div>
                ),
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductInformationSection;
