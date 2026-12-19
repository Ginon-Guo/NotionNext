import FlipCard from '@/components/FlipCard'
import { siteConfig } from '@/lib/config'
import SmartLink from '@/components/SmartLink'
import CONFIG from '../config'

/**
 * 交流频道
 * @returns
 */
export default function TouchMeCard() {
  if (!JSON.parse(siteConfig('HEO_SOCIAL_CARD', null, CONFIG))) {
    return <></>
  }

  // 社群地址留空或为 # 时视为尚未开放：卡片正常展示，但不做任何跳转
  const rawUrl = siteConfig('HEO_SOCIAL_CARD_URL', null, CONFIG)
  const socialCardUrl = typeof rawUrl === 'string' ? rawUrl.trim() : ''
  const hasLink = Boolean(socialCardUrl) && socialCardUrl !== '#'

  const backContent = (
    <div className='font-[1000] text-xl h-full'>
      {siteConfig('HEO_SOCIAL_CARD_TITLE_3', null, CONFIG)}
    </div>
  )

  return (
    <div className={'relative h-28 text-white flex flex-col'}>
      <FlipCard
        className={`${hasLink ? 'cursor-pointer' : 'cursor-default'} lg:p-6 p-4 border rounded-xl bg-[#4f65f0] dark:bg-yellow-600 dark:border-gray-600`}
        frontContent={
          <div className='h-full'>
            <h2 className='font-[1000] text-3xl'>
              {siteConfig('HEO_SOCIAL_CARD_TITLE_1', null, CONFIG)}
            </h2>
            <h3 className='pt-2'>
              {siteConfig('HEO_SOCIAL_CARD_TITLE_2', null, CONFIG)}
            </h3>
            <div
              className='absolute left-0 top-0 w-full h-full'
              style={{
                background:
                  'url(https://bu.dusays.com/2023/05/16/64633c4cd36a9.png) center center no-repeat'
              }}></div>
          </div>
        }
        backContent={
          hasLink ? (
            <SmartLink href={socialCardUrl}>{backContent}</SmartLink>
          ) : (
            backContent
          )
        }
      />
    </div>
  )
}
