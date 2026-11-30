import { defineContract } from '@fabrika/app/contract'

export const contract = defineContract({ app: 'aws-hello', dimensions: {}, actions: {}, roles: {} }, (c) => ({
	health: c.health('/healthz'),
}))
