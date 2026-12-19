// Where the result page sends people. Trial sign-up flows live in the product apps; override with env if a deep link exists.
export const PRODUCT_URL: Record<'orbit' | 'command' | 'ascent', string> = {
  orbit: process.env.NEXT_PUBLIC_TOOLS_TRIAL_ORBIT || 'https://orbit.labelnest.in',
  command: process.env.NEXT_PUBLIC_TOOLS_TRIAL_COMMAND || 'https://nestlens.labelnest.in',
  ascent: process.env.NEXT_PUBLIC_TOOLS_TRIAL_ASCENT || 'https://ascent.labelnest.in',
}
