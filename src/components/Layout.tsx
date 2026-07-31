import { Outlet } from 'react-router-dom'

export default function Layout() {
  return (
    <main className="min-h-screen h-[100dvh] w-full bg-white text-[#0f172a] flex items-center justify-center p-6 overflow-hidden select-none">
      <Outlet />
    </main>
  )
}
