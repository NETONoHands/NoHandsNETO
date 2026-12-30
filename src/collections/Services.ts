import type { CollectionConfig } from 'payload'

export const Services: CollectionConfig = {
  slug: 'services',
  labels: { singular: 'Serviço', plural: 'Serviços' },
  admin: { useAsTitle: 'name', defaultColumns: ['name', 'type', 'order'] },
  access: { read: () => true },
  defaultSort: 'order',
  fields: [
    { name: 'name', label: 'Nome', type: 'text', required: true },
    {
      name: 'type',
      label: 'Tipo',
      type: 'select',
      required: true,
      defaultValue: 'setup',
      options: [
        { label: 'Setups & Streamer.bot', value: 'setup' },
        { label: 'Inglês', value: 'aula' },
      ],
    },
    { name: 'description', label: 'Descrição', type: 'textarea' },
    { name: 'order', label: 'Ordem', type: 'number', defaultValue: 0 },
  ],
}
