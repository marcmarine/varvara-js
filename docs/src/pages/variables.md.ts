import { getEntry } from 'astro:content'
import type { APIRoute } from 'astro'
import { markdownResponse } from '../lib/markdown-response'

export const GET: APIRoute = async () =>
  markdownResponse((await getEntry('docs', 'variables'))?.body)
