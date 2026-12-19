'use client'
import { useEffect } from 'react'
import { track } from './track'

export default function DashTrack({ code }: { code: string }) {
  useEffect(() => { track('group_dashboard_viewed', { groupCode: code }) }, [code])
  return null
}
