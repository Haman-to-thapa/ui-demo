export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  publishDate: string;
  readTime: string;
  category: string;
  tags: string[];
  featuredImage: string;
  slug: string;
}

export interface BlogCategory {
  id: string;
  name: string;
  count: number;
  description: string;
}

export interface BlogTag {
  id: string;
  name: string;
  count: number;
}