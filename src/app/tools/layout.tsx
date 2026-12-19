import ToolsStyle from '@/components/tools/ToolsStyle'
export default function ToolsLayout({ children }: { children: React.ReactNode }) {
  return <div className="tlx"><ToolsStyle />{children}</div>
}
