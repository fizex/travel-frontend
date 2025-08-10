import { Card } from '@/components/ui/card'

const AdPlaceholder = ({ type = 'banner', className = '' }) => {
  const getAdConfig = (type) => {
    switch (type) {
      case 'hero':
        return {
          width: 'w-full',
          height: 'h-20',
          text: 'Hero Banner Ad (728x90)',
          bgColor: 'bg-gray-100'
        }
      case 'sidebar':
        return {
          width: 'w-full',
          height: 'h-64',
          text: 'Sidebar Ad (300x250)',
          bgColor: 'bg-gray-50'
        }
      case 'in-article':
        return {
          width: 'w-full',
          height: 'h-32',
          text: 'In-Article Ad (728x90)',
          bgColor: 'bg-gray-100'
        }
      case 'sticky':
        return {
          width: 'w-full',
          height: 'h-16',
          text: 'Sticky Banner Ad (728x90)',
          bgColor: 'bg-gray-200'
        }
      default:
        return {
          width: 'w-full',
          height: 'h-24',
          text: 'Banner Ad',
          bgColor: 'bg-gray-100'
        }
    }
  }

  const config = getAdConfig(type)

  return (
    <Card className={`${config.width} ${config.height} ${config.bgColor} border-2 border-dashed border-gray-300 flex items-center justify-center ${className}`}>
      <div className="text-center">
        <div className="text-sm font-medium text-gray-500 mb-1">
          Google AdSense
        </div>
        <div className="text-xs text-gray-400">
          {config.text}
        </div>
      </div>
    </Card>
  )
}

export default AdPlaceholder

