import React from 'react';
import PageHead from '../components/PageHead';
import Workspace from '../components/Workspace';
import { blogFetcher } from '../hooks/blog/index';

const Index = (props) => {
  return (
    <>
      <PageHead />
      <Workspace posts={props.blog} currentYear={props.currentYear} />
    </>
  );
};

export async function getStaticProps() {
  const blog = await getBlogData();

  return {
    props: {
      currentYear: new Date().getFullYear(),
      blog,
    },
    revalidate: 60,
  };
}

export async function getBlogData() {
  const data = await blogFetcher(
    'https://dev.to/api/articles?username=jvidaln&per_page=8'
  );

  if (!Array.isArray(data)) {
    return [];
  }

  const detailed = await Promise.all(
    data.map(async (post) => {
      const full = await blogFetcher(
        `https://dev.to/api/articles/${post.id}`
      );

      return {
        id: post.id,
        title: post.title,
        url: post.url,
        description: post.description,
        cover_image: post.cover_image,
        social_image: post.social_image,
        published_at: post.published_at,
        tags: post.tags,
        reading_time_minutes: post.reading_time_minutes,
        body_html: full?.body_html || '',
      };
    })
  );

  return detailed;
}

export default Index;
