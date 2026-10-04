import type { StructureResolver } from "sanity/structure";
import { CogIcon } from "@sanity/icons/Cog";
import HomeIcon from "@sanity/icons/Home";

export const SINGLETONS = ['blogPage', 'siteSettings']

export const structure: StructureResolver = (Struct) => Struct.list().title('Content').items([
  Struct.listItem()
    .title('Blog page')
    .icon(HomeIcon)
    .child(Struct.document().schemaType('blogPage').documentId('blogPage').title('Blog page')),
  Struct.listItem()
    .title('Site settings')
    .icon(CogIcon)
    .child(
      Struct.document().schemaType('siteSettings').documentId('siteSettings').title('Site settings'),
    ),
  Struct.divider(),
  Struct.documentTypeListItem('post').title('Posts'),
  Struct.documentTypeListItem('category').title('Categories'),
  Struct.documentTypeListItem('author').title('Authors'),
])
