import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import {schemaTypes} from './schemaTypes'
import {SINGLETONS, structure} from './structure'

// singletons can be edited and published, but not duplicated or deleted
const SINGLETON_ACTIONS = ['publish', 'discardChanges', 'restore']

export default defineConfig({
  name: 'default',
  title: 'basement-challenge-2026',

  projectId: 'niejbmcf',
  dataset: 'production',

  plugins: [structureTool({structure}), visionTool()],

  schema: {
    types: schemaTypes,
    // hide singletons from the "create new document" menu
    templates: (templates) => templates.filter(({schemaType}) => !SINGLETONS.includes(schemaType)),
  },
  document: {
    actions: (actions, {schemaType}) =>
      SINGLETONS.includes(schemaType)
        ? actions.filter(({action}) => action && SINGLETON_ACTIONS.includes(action))
        : actions,
  },
})
