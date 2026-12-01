import type { CollectionConfig } from 'payload'

export const Articles: CollectionConfig = {
  slug: 'articles',
  labels: { singular: 'Matéria', plural: 'Matérias' },
  admin: { useAsTitle: 'title', defaultColumns: ['title', 'source', 'date'] },
  access: { read: () => true },
  defaultSort: '-date',
  fields: [
    { name: 'title', label: 'Título', type: 'text', required: true },
    { name: 'source', label: 'Veículo', type: 'text', required: true },
    {
      name: 'date',
      label: 'Data de publicação',
      type: 'date',
      required: true,
      admin: { date: { pickerAppearance: 'dayOnly' } },
    },
    { name: 'summary', label: 'Resumo', type: 'textarea', required: true },
    { name: 'externalUrl', label: 'Link externo', type: 'text', required: true },
  ],
}
