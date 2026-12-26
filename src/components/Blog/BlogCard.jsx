import { Card, CardCaption, CardImage } from "../Common/MediaCard";

const EXTERNAL = { target: "_blank", rel: "noopener noreferrer" };

// Image and caption are separate links, so the image carries the title as its alt text.
const BlogCard = ({ image, imageHref, captionHref, title, category }) => (
  <Card>
    <a href={imageHref} {...EXTERNAL}>
      <CardImage src={image} alt={title} />
    </a>
    <a href={captionHref} {...EXTERNAL}>
      <CardCaption title={title} category={category} />
    </a>
  </Card>
);

export default BlogCard;
