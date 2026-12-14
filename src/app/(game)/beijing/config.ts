import { Config, Line } from '@/lib/types'
import { MapboxOptions } from 'mapbox-gl'
import { Metadata } from 'next'
import lines from './data/lines.json'

export const BEG_THRESHOLD = 0.2

export const LINES: Record<string, Line> = lines

export const METADATA: Metadata = {
  title: 'Beijing Subway Memory',
  description: '你能记住多少个北京地铁站名？',
  openGraph: {
    title: 'Beijing Subway Memory',
    description: '你能记住多少个北京地铁站名？',
    type: 'website',
    locale: 'zh_CN',
    url: 'https://metro-memory.com/beijing',
  },
}

export const MAP_CONFIG: MapboxOptions = {
  container: 'map',
  style: 'mapbox://styles/benjamintd/cls4h02hy019201qygvumc0nb',
  bounds: [
    [115.94, 39.48],
    [116.79, 40.26],
  ],
  dragRotate: false,
  minZoom: 6,
  fadeDuration: 50,
}

export const STRIPE_LINK = 'https://buy.stripe.com/cN2aFb0nI1rI9bi5km'

export const CITY_NAME = 'beijing'

export const LOCALE = 'zh-CN'

export const MAP_FROM_DATA = true

const config: Config = {
  MAP_FROM_DATA,
  LOCALE,
  STRIPE_LINK,
  CITY_NAME,
  MAP_CONFIG,
  METADATA,
  LINES,
  BEG_THRESHOLD,
}

export default config
