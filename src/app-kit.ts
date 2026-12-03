import { defineApp } from '@fabrika/app/contract'
import { vocabulary } from './vocabulary'

// No tables: serve takes database: null.
export const app = defineApp(vocabulary)
