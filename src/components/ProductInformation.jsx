
function renderText(children = []) {
  return children.map((child, index) => {
    if (child.type === "link") {
      const safeUrl = /^(https?:\/\/|mailto:)/i.test(
        child.url || ""
      );

      return safeUrl ? (
        <a
          key={index}
          href={child.url}
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-4"
        >
          {renderText(child.children)}
        </a>
      ) : (
        <span key={index}>
          {renderText(child.children)}
        </span>
      );
    }

    let content = child.text;

    if (child.bold) {
      content = <strong>{content}</strong>;
    }

    if (child.italic) {
      content = <em>{content}</em>;
    }

    if (child.underline) {
      content = <u>{content}</u>;
    }

    if (child.strikethrough) {
      content = <s>{content}</s>;
    }

    if (child.code) {
      content = (
        <code className="rounded bg-gray-100 px-1">
          {content}
        </code>
      );
    }

    return <span key={index}>{content}</span>;
  });
}

function renderBlock(block, index) {
  switch (block.type) {
    case "paragraph":
      return (
        <p key={index} className="leading-8">
          {renderText(block.children)}
        </p>
      );

    case "heading": {
      const level = Math.min(
        6,
        Math.max(3, Number(block.level) || 3)
      );

      const Heading = `h${level}`;

      return (
        <Heading
          key={index}
          className="text-xl font-bold text-black"
        >
          {renderText(block.children)}
        </Heading>
      );
    }

    case "list": {
      const List =
        block.format === "ordered" ? "ol" : "ul";

      return (
        <List
          key={index}
          className={`space-y-2 pl-6 ${
            block.format === "ordered"
              ? "list-decimal"
              : "list-disc"
          }`}
        >
          {block.children?.map((item, itemIndex) => (
            <li key={itemIndex}>
              {renderText(item.children)}
            </li>
          ))}
        </List>
      );
    }

    case "quote":
      return (
        <blockquote
          key={index}
          className="border-l-4 border-black/20 pl-5 italic"
        >
          {renderText(block.children)}
        </blockquote>
      );

    case "code":
      return (
        <pre
          key={index}
          className="overflow-x-auto rounded-lg bg-gray-100 p-4 text-sm"
        >
          <code>
            {block.children?.map((child) => child.text).join("")}
          </code>
        </pre>
      );

    case "image":
      return block.image?.url ? (
        <img
          key={index}
          src={block.image.url}
          alt={block.image.alternativeText || ""}
          loading="lazy"
          className="max-h-96 max-w-full rounded-xl object-contain"
        />
      ) : null;

    default:
      return null;
  }
}

function ProductInformation({ product }) {
  const description = product.description;

  const activeVariants =
    product.product_variants?.filter(
      (variant) => variant.isActive
    ) || [];

  const specifications = [
    {
      label: "Product Name",
      value: product.name,
    },
    {
      label: "SKU",
      value: product.sku,
    },
    {
      label: "Category",
      value: product.category?.name,
    },
    {
      label: "Weight",
      value:
        product.weightGrams != null
          ? product.weightGrams >= 1000
            ? `${product.weightGrams / 1000} kg`
            : `${product.weightGrams} g`
          : null,
    },
    {
      label: "Available Variants",
      value:
        activeVariants.length > 0
          ? activeVariants.length
          : null,
    },
  ].filter(
    (item) =>
      item.value !== null &&
      item.value !== undefined &&
      item.value !== ""
  );

  const hasDescription =
    Array.isArray(description) &&
    description.length > 0;

  return (
    <div className="mt-16 space-y-12 border-t border-black/10 pt-12 sm:mt-20">

      {/* Product Description */}
      {(hasDescription || product.shortDescription) && (
        <section>
          <div className="mb-6 flex items-center gap-3">
            <span className="h-px w-8 bg-black" />

            <span className="text-xs font-bold tracking-[0.2em] text-gray-500">
              PRODUCT OVERVIEW
            </span>
          </div>

          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Product Description
          </h2>

          <div className="mt-6 max-w-4xl space-y-4 text-base leading-8 text-gray-600">
            {hasDescription
              ? description.map(renderBlock)
              : <p>{product.shortDescription}</p>}
          </div>
        </section>
      )}

      {/* Product Specifications */}
      {specifications.length > 0 && (
        <section>
          <div className="mb-6 flex items-center gap-3">
            <span className="h-px w-8 bg-black" />

            <span className="text-xs font-bold tracking-[0.2em] text-gray-500">
              PRODUCT DATA
            </span>
          </div>

          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Product Specifications
          </h2>

          <div className="mt-6 overflow-hidden rounded-xl border border-black/10">
            <table className="w-full table-fixed text-left text-sm sm:text-base">
              <tbody>
                {specifications.map((item, index) => (
                  <tr
                    key={item.label}
                    className={`border-b border-black/10 last:border-b-0 ${
                      index % 2 === 0
                        ? "bg-gray-50"
                        : "bg-white"
                    }`}
                  >
                    <th
                      scope="row"
                      className="w-[40%] break-words px-4 py-4 font-semibold text-black sm:px-6"
                    >
                      {item.label}
                    </th>

                    <td className="break-words px-4 py-4 text-gray-600 sm:px-6">
                      {item.value}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

    </div>
  );
}

export default ProductInformation;
