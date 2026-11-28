const DECIMALS = 18

// "1.19" -> 1190000000000000000n (inteiro, sem perder precisão)
export function toWei(value: string): bigint {
  const [int, frac = ''] = value.split('.')
  return BigInt(int + frac.padEnd(DECIMALS, '0').slice(0, DECIMALS))
}

// 1190000000000000000n -> "1,19 ETH"
export function formatWei(wei: bigint): string {
  const s = wei.toString().padStart(DECIMALS + 1, '0')
  const int = s.slice(0, -DECIMALS)
  const frac = s.slice(-DECIMALS).replace(/0+$/, '').padEnd(2, '0')
  return `${int},${frac} ETH`
}