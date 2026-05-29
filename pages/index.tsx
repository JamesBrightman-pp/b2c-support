import dynamic from 'next/dynamic'

const SupportDebugTool = dynamic(
  () => import('../components/support-debug/SupportDebugTool'),
  { ssr: false }
)

export default function Home() {
  return <SupportDebugTool />
}
