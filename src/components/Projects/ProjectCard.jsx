import { Card, CardCaption, CardImage } from "../Common/MediaCard";

// The whole card is one link, so the image needs no alt text of its own.
const ProjectCard = ({ href, image, title, category }) => (
  <a href={href} target="_blank" rel="noopener noreferrer">
    <Card>
      <CardImage src={image} />
      <CardCaption title={title} category={category} />
    </Card>
  </a>
);

export default ProjectCard;
