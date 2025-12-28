import { type SchemaTypeDefinition } from 'sanity'
import product from './product'
import category from './category'
import MainImage from './MainImage'
import Grid from './Grid'
import blog from './blog'

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [product,category,MainImage,Grid,blog],
}
