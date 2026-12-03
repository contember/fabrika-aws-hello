import { app } from './src/app-kit'

// serve takes only the contract the kit built; one from defineContract stops every boot.
export const contract = app.contract((c) => ({
	health: c.health('/healthz'),
}))
