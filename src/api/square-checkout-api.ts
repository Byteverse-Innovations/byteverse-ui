import { graphqlClient } from './clients'

export type CreateSquareCheckoutInput = {
  serviceId: string
  addonIds?: string[]
  customerName: string
  customerEmail: string
  customerPhone?: string
  notes?: string
  redirectUrl?: string
}

export type SquareCheckoutResult = {
  checkoutUrl: string
  orderId: string
  paymentLinkId: string
  totalAmount: number
}

const CREATE_SQUARE_CHECKOUT = `
  mutation createSquareCheckout($input: CreateSquareCheckoutInput!) {
    createSquareCheckout(input: $input) {
      checkoutUrl
      orderId
      paymentLinkId
      totalAmount
    }
  }
`

export async function createSquareCheckout(
  input: CreateSquareCheckoutInput
): Promise<SquareCheckoutResult> {
  const data = await graphqlClient.request<{ createSquareCheckout: SquareCheckoutResult }>(
    CREATE_SQUARE_CHECKOUT,
    { input }
  )
  if (!data.createSquareCheckout?.checkoutUrl) {
    throw new Error('Failed to create Square checkout')
  }
  return data.createSquareCheckout
}

/** True when Square checkout is disabled or credentials are incomplete. */
export function isSquareUnavailableError(error: unknown): boolean {
  const message = error instanceof Error ? error.message : String(error)
  return /disabled|not configured|missing in Secrets Manager|access token is missing/i.test(
    message
  )
}
