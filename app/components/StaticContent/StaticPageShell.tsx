import type { ReactNode } from 'react'
import PageLayout from '@/app/Layout/PageLayout'
import BackButton from '@/app/components/Utils/BackButton'

interface StaticPageShellProps {
  title: string
  eyebrow?: string
  description?: string
  updated?: string
  back?: boolean
  wide?: boolean
  children: ReactNode
}

const StaticPageShell = ({
  title,
  eyebrow,
  description,
  updated,
  back = false,
  wide = false,
  children,
}: StaticPageShellProps) => {
  return (
    <PageLayout>
      <div className="w-full px-5 py-12 sm:px-8 sm:py-16 lg:px-10 lg:py-20 xl:px-0">
        <div className={`mx-auto w-full ${wide ? 'max-w-7xl' : 'max-w-4xl'}`}>
          <header className="mb-10 border-b border-white/10 pb-9 sm:mb-12 sm:pb-11">
            {back && (
              <div className="mb-7">
                <BackButton />
              </div>
            )}

            {eyebrow && (
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.24em] text-primary">
                {eyebrow}
              </p>
            )}

            <h1 className="max-w-5xl text-balance text-3xl font-semibold leading-tight tracking-[-0.035em] text-white sm:text-4xl lg:text-5xl">
              {title}
            </h1>

            {description && (
              <p className="mt-5 max-w-3xl font-sans text-base leading-7 text-secondary sm:text-lg sm:leading-8">
                {description}
              </p>
            )}

            {updated && (
              <p className="mt-5 inline-flex rounded-full border border-white/10 bg-surface/70 px-3 py-1.5 font-sans text-xs text-tertiary">
                Last updated: {updated}
              </p>
            )}
          </header>

          {children}
        </div>
      </div>
    </PageLayout>
  )
}

export default StaticPageShell
