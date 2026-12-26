import { useEffect, useMemo, useRef, useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { Button } from '@/components/lego_blocks/units/ui/button'
import type { ActivityChain } from '@/services/lego_blocks/units/aiActivityParserBlock'
import { formatChainTranscriptBlock, type ChainSessionTranscriptBlock } from '@/services/lego_blocks/integrations/getChainTranscriptBlock'

/** Copies a chain's whole transcript as markdown, whichever session is shown. */
export default function CopyTranscriptButtonBlock({ chain, parts }: { chain: ActivityChain; parts: ChainSessionTranscriptBlock[] | null }) {
  const [copied, setCopied] = useState(false)
  const timer = useRef<number | undefined>(undefined)
  // Formatted from the sessions already in hand, not re-read on click: Safari
  // refuses a clipboard write that waits on a disk read.
  const markdown = useMemo(() => (parts ? formatChainTranscriptBlock(chain, parts) : null), [chain, parts])
  useEffect(() => { setCopied(false); return () => window.clearTimeout(timer.current) }, [chain])

  const copy = async () => {
    if (!markdown) return
    try {
      await navigator.clipboard.writeText(markdown)
      setCopied(true)
      window.clearTimeout(timer.current)
      timer.current = window.setTimeout(() => setCopied(false), 1500)
    } catch {
      // Refused without a secure context or permission: the label stays as it was.
    }
  }

  return (
    <Button type="button" variant="outline" size="sm" onClick={() => void copy()} disabled={!markdown} aria-label="Copy entire transcript">
      {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
      {copied ? 'Copied' : 'Copy all'}
    </Button>
  )
}
