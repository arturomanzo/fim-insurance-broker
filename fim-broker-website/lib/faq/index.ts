export interface FaqItem {
  question: string
  answer: string
}

export interface FaqCta {
  text: string
  description?: string
  primary: { label: string; href: string }
  secondary?: { label: string; href: string }
}

export interface FaqCategory {
  slug: string
  title: string
  intro?: string
  cta: FaqCta
  items: FaqItem[]
}

export function buildFaqSchema(items: readonly FaqItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  }
}
