import mitt from 'mitt'

type events = {
  [K in 'toggle-auth-modal' | 'toggle-add-customer-modal']: any | undefined
}

export const emitter = mitt<events>()
