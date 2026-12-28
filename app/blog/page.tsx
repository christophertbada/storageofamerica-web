import type { Metadata } from 'next';
import PageHero from '../../components/PageHero';
import PostList from '../../components/PostList';

export const metadata: Metadata = {
  title: 'Blog | Storage Of America',
  description: 'Storage tips, packing guides and local guides from Storage of America.',
  alternates: { canonical: '/blog/' },
};
export default function Blog() {
  return (<><PageHero h1="Blog" sub="Storage tips, packing guides and local guides." /><PostList page={1} /></>);
}
