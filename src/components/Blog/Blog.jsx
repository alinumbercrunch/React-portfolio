import { useTranslation } from "react-i18next";
import { POSTS } from "../../data/posts";
import SectionTitle from "../Common/SectionTitle";
import BlogCard from "./BlogCard";

const Blog = () => {
  const { t } = useTranslation();

  return (
    <section id="blog">
      <SectionTitle titleKey="blog.title" />
      <div className="grid grid-cols-2 gap-10">
        {POSTS.map(({ id, i18nKey, image, imageHref, captionHref }) => (
          <div key={id}>
            <BlogCard
              image={image}
              imageHref={imageHref}
              captionHref={captionHref}
              title={t(`${i18nKey}.title`)}
              category={t(`${i18nKey}.category`)}
            />
          </div>
        ))}
      </div>
    </section>
  );
};

export default Blog;
