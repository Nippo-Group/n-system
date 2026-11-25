export type SNSType = 'YouTube' | 'LINE' | 'Instagram' | 'X' | 'Facebook' | 'TikTok' | 'LinkedIn'

export type SNS = {
  type: SNSType
  url: string
}
