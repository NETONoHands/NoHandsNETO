import type { CollectionConfig } from 'payload'

export const Projects: CollectionConfig = {
  slug: 'projects',
  labels: { singular: 'Projeto', plural: 'Projetos' },
  admin: { useAsTitle: 'title', defaultColumns: ['title', 'category', 'slug'] },
  access: { read: () => true },
  fields: [
    { name: 'title', label: 'Título', type: 'text', required: true },
    { name: 'slug', type: 'text', required: true, unique: true, index: true },
    { name: 'summary', label: 'Resumo', type: 'textarea', required: true },
    { name: 'description', label: 'Descrição', type: 'textarea', required: true },
    {
      name: 'category',
      label: 'Categoria',
      type: 'select',
      required: true,
      defaultValue: 'Web',
      options: ['Acessibilidade', 'Games', 'Web', 'Outros'],
    },
    {
      name: 'techStack',
      label: 'Tecnologias',
      type: 'array',
      fields: [{ name: 'name', type: 'text', required: true }],
    },
    {
      name: 'accessibilityFeatures',
      label: 'Recursos de acessibilidade',
      type: 'array',
      fields: [{ name: 'text', type: 'text', required: true }],
    },
    { name: 'githubUrl', label: 'URL do GitHub', type: 'text' },
    { name: 'liveUrl', label: 'URL do projeto no ar', type: 'text' },
    { name: 'image', label: 'Imagem', type: 'upload', relationTo: 'media' },
  ],
}
