import type { Payload } from 'payload'
import { articles, projects } from './services/api'

const services = [
  { name: 'Básico', price: 100, order: 1 },
  { name: 'Intermediário', price: 220, order: 2 },
  { name: 'Avançado', price: 450, order: 3 },
]

const toIsoDate = (value: string) => {
  const [day, month, year] = value.split('/')
  return `${year}-${month}-${day}T00:00:00.000Z`
}

async function exists(payload: Payload, collection: 'projects' | 'articles' | 'services', field: string, value: string) {
  const { totalDocs } = await payload.count({ collection, where: { [field]: { equals: value } } })
  return totalDocs > 0
}

// Idempotente: só cria o que ainda não existe, então pode rodar mais de uma vez.
export async function seed(payload: Payload): Promise<void> {
  let created = 0

  for (const project of projects) {
    if (await exists(payload, 'projects', 'slug', project.slug)) continue
    await payload.create({
      collection: 'projects',
      data: {
        title: project.title,
        slug: project.slug,
        summary: project.summary,
        description: project.description,
        category: project.category,
        techStack: project.techStack.map((name) => ({ name })),
        accessibilityFeatures: project.accessibilityFeatures.map((text) => ({ text })),
        githubUrl: project.githubUrl,
        liveUrl: project.liveUrl,
      },
    })
    created++
  }

  for (const article of articles) {
    if (await exists(payload, 'articles', 'externalUrl', article.externalUrl)) continue
    await payload.create({
      collection: 'articles',
      data: {
        title: article.title,
        source: article.source,
        date: toIsoDate(article.date),
        summary: article.summary,
        externalUrl: article.externalUrl,
      },
    })
    created++
  }

  for (const service of services) {
    if (await exists(payload, 'services', 'name', service.name)) continue
    await payload.create({ collection: 'services', data: { ...service, type: 'setup' } })
    created++
  }

  payload.logger.info(`Seed concluído: ${created} registros criados.`)
}
