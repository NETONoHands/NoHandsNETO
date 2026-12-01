import type { CollectionConfig } from 'payload'

export const Services: CollectionConfig = {
  slug: 'services',
  labels: { singular: 'Serviço', plural: 'Serviços' },
  admin: { useAsTitle: 'name', defaultColumns: ['name', 'type', 'price', 'order'] },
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
        { label: 'Pacote de setup', value: 'setup' },
        { label: 'Aula', value: 'aula' },
      ],
    },
    { name: 'price', label: 'Preço (R$)', type: 'number', min: 0 },
    { name: 'description', label: 'Descrição', type: 'textarea' },
    { name: 'order', label: 'Ordem', type: 'number', defaultValue: 0 },
  ],
}
