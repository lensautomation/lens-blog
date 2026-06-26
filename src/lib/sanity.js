import { createClient } from '@sanity/client'
import imageUrlBuilder from '@sanity/image-url'

export const client = createClient({
  projectId: 'pwf6sq6x',
  dataset: 'production',
  apiVersion: '2024-01-01',
  useCdn: true,
  token: import.meta.env.VITE_SANITY_WRITE_TOKEN,
})

export const writeClient = client.withConfig({
  useCdn: false,
  token: import.meta.env.VITE_SANITY_WRITE_TOKEN,
})

const builder = imageUrlBuilder(client)
export const urlFor = (source) => builder.image(source)

// GROQ queries
export const queries = {
  allPosts: `*[_type == "post"] | order(publishedAt desc) {
    _id,
    title,
    slug,
    author,
    category,
    excerpt,
    mainImage,
    publishedAt,
    featured
  }`,

  featuredPost: `*[_type == "post" && featured == true] | order(publishedAt desc)[0] {
    _id,
    title,
    slug,
    author,
    category,
    excerpt,
    mainImage,
    publishedAt
  }`,

  postsByCategory: `*[_type == "post" && category == $category] | order(publishedAt desc) {
    _id,
    title,
    slug,
    author,
    category,
    excerpt,
    mainImage,
    publishedAt,
    featured
  }`,

  singlePost: `*[_type == "post" && slug.current == $slug][0] {
    _id,
    title,
    slug,
    author,
    category,
    excerpt,
    mainImage,
    body,
    publishedAt,
    seoDescription
  }`,

  relatedPosts: `*[_type == "post" && category == $category && slug.current != $currentSlug] | order(publishedAt desc)[0...3] {
    _id,
    title,
    slug,
    category,
    excerpt,
    mainImage,
    publishedAt
  }`,

  homepageSignals: `*[_type == "post"] | order(publishedAt desc)[0...6] {
    _id,
    title,
    slug,
    mainImage,
    publishedAt
  }`,
}
