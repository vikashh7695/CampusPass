import { useState } from 'react'
import Navbar from '../../components/Navbar'
import ApplyPass from './ApplyPass'
import MyPasses from './MyPasses'

const TABS = [
  { key: 'apply', label: 'Apply' },
  { key: 'passes', label: 'My Passes' },
]

export default function StudentDashboard() {
  const [tab, setTab] = useState('passes')
  const [, forceRerender] = useState(0)
  const bump = () => forceRerender(n => n + 1)

  return (
    <div className="min-h-screen">
      <Navbar tabs={TABS} activeTab={tab} onTabChange={setTab} />
      <main className="max-w-5xl mx-auto px-6 py-8">
        {tab === 'apply' && <ApplyPass onSubmitted={bump} />}
        {tab === 'passes' && <MyPasses onChange={bump} />}
      </main>
    </div>
  )
}
