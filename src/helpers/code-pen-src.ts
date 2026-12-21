export function getCodePenSrc({
  codePenId,
  tabs = 'result',
  clickToLoad = false,
  editable = false,
  theme = 'default',
}: {
  codePenId: string
  tabs?: string[] | 'js' | 'css' | 'scss' | 'less' | 'result'
  clickToLoad?: boolean
  editable?: boolean
  theme?: string
}) {
  const defaultTab = Array.isArray(tabs) ? (tabs[0] ?? 'result') : tabs

  return `https://codepen.io/team/codepen/embed${
    clickToLoad ? '/preview' : ''
  }/${codePenId}?height=265&theme-id=${theme}&default-tab=${defaultTab}${
    editable ? '&editable=true' : ''
  }`
}
