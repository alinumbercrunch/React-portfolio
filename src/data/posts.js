import myStory from "../assets/blog/Japanese-blog.png";
import shoppiSheep from "../assets/ShoppiSheep.jpg";

const MY_STORY_ARTICLE = "https://www.wantedly.com/users/176929662/post_articles/935377";
const SHOPPISHEEP_ARTICLE = "https://www.wantedly.com/users/176929662/post_articles/937618";

// `i18nKey` points at the { title, category } pair to show; the ShoppiSheep post reuses the project's.
// TODO: both cards open the same two articles (image → first, caption → second). Confirm the intended link per post.
export const POSTS = [
  { id: "myStory", i18nKey: "blog.items.myStory", image: myStory, imageHref: MY_STORY_ARTICLE, captionHref: SHOPPISHEEP_ARTICLE },
  { id: "shoppiSheep", i18nKey: "projects.items.shoppiSheep", image: shoppiSheep, imageHref: MY_STORY_ARTICLE, captionHref: SHOPPISHEEP_ARTICLE },
];
