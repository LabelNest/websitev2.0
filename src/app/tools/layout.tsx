import ToolsStyle from '@/components/tools/ToolsStyle'
export default function ToolsLayout({ children }: { children: React.ReactNode }) {
  return <div className="tl"><ToolsStyle />{children}</div>
}
