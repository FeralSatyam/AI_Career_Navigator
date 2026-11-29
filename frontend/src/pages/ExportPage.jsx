import React, { useState } from 'react'

const initialSections = {
  readiness: true,
  gapAnalysis: true,
  weeklyPlan: true,
  resourceLinks: true,
  peerComparison: false,
}

const skillGaps = [
  { skill: 'Python & data wrangling', score: 88, complete: true },
  { skill: 'Statistics & probability', score: 62 },
  { skill: 'Classical ML', score: 55 },
  { skill: 'Deep learning', score: 30 },
  { skill: 'Experimentation & evaluation', score: 35 },
  { skill: 'Deployment & MLOps', score: 15 },
  { skill: 'Cloud & infrastructure', score: 25 },
]

const weeks = [
  {
    week: 1,
    title: 'The maths you actually use',
    subtitle: 'Linear algebra, gradients and probability, applied',
    project: 'Linear regression from scratch',
    resources: '3Blue1Brown — Essence of Linear Algebra · StatQuest — statistics fundamentals · Khan Academy multivariable calculus',
  },
  {
    week: 2,
    title: 'Classical ML, done properly',
    subtitle: 'Pipelines, validation and honest metrics',
    project: 'End-to-end tabular model',
    resources: 'scikit-learn user guide · Kaggle Learn — Intermediate ML · Made With ML — modelling basics',
  },
  {
    week: 3,
    title: 'Deep learning foundations',
    subtitle: 'PyTorch tensors, autograd, training loops',
    project: 'Image classifier from scratch',
    resources: 'PyTorch — 60 Minute Blitz · fast.ai Practical Deep Learning, part 1 · Google Colab free GPU',
  },
  {
    week: 4,
    title: 'Transformers and NLP',
    subtitle: 'Attention, tokenisation, fine-tuning',
    project: 'Fine-tune DistilBERT',
    resources: 'Hugging Face NLP course · The Illustrated Transformer · Hugging Face model hub',
  },
  {
    week: 5,
    title: 'Experiment tracking and evaluation',
    subtitle: 'Reproducibility, baselines, error analysis',
    project: 'Compare and track model experiments',
    resources: 'MLflow tracking docs · Weights & Biases guides · Evidently AI',
  },
  {
    week: 6,
    title: 'Serving models',
    subtitle: 'FastAPI, Docker, latency budgets',
    project: 'Deploy a model API',
    resources: 'FastAPI tutorial · Docker getting started · Hugging Face Spaces',
  },
  {
    week: 7,
    title: 'MLOps and pipelines',
    subtitle: 'Data versioning, CI, drift monitoring',
    project: 'Build a reproducible ML pipeline',
    resources: 'Made With ML — MLOps · DVC user guide · GitHub Actions docs',
  },
  {
    week: 8,
    title: 'LLM applications and interview prep',
    subtitle: 'RAG, embeddings, evals, telling the story',
    project: 'Build and evaluate a RAG application',
    resources: 'Hugging Face course · Full Stack Deep Learning · OpenAI Cookbook',
  },
]

const Switch = ({ label, checked, onChange }) => (
  <button
    type='button'
    role='switch'
    aria-checked={checked}
    onClick={onChange}
    className='flex w-full items-center justify-between gap-4 py-2 text-left text-[14px] text-[#51483c]'
  >
    <span>{label}</span>
    <span className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${checked ? 'bg-[#c77740]' : 'bg-[#d8d0c3]'}`}>
      <span className={`absolute top-[3px] h-[18px] w-[18px] rounded-full bg-white shadow-sm transition-transform ${checked ? 'translate-x-[23px]' : 'translate-x-[3px]'}`} />
    </span>
  </button>
)

const ReportPage = ({ children, page, layout, pageCount }) => {
  const density = layout === 'Compact'
    ? 'px-6 pb-8 pt-7 sm:px-8 sm:pb-10 sm:pt-8 lg:px-9'
    : 'px-7 pb-12 pt-8 sm:px-10 sm:pb-14 sm:pt-10 lg:px-12 lg:pt-12'

  return (
    <article className={`relative mx-auto flex aspect-[0.707] min-h-[720px] w-full max-w-[660px] flex-col rounded-[6px] shadow-[0_2px_8px_rgba(80,60,35,0.07)] ${density} print:aspect-auto print:min-h-[270mm] print:max-w-none print:rounded-none print:shadow-none print:break-after-page ${layout === 'Plain' ? 'bg-white' : 'bg-[#fffaf2]'}`}>
    {children}
    <footer className='mt-auto flex justify-between pt-10 text-[10px] text-[#a59a89] sm:text-[11px]'>
      <span>waypoint.app/r/8f21c</span>
      <span>Page {page} of {pageCount}</span>
    </footer>
    </article>
  )
}

const ExportPage = () => {
  const [sections, setSections] = useState(initialSections)
  const [layout, setLayout] = useState('Warm')
  const pageCount = sections.weeklyPlan ? 3 : 1

  const toggleSection = (section) => {
    setSections((current) => ({ ...current, [section]: !current[section] }))
  }

  return (
    <section className='mx-auto w-full max-w-[1280px] px-4 pb-12 pt-6 font-scoutie text-[#282118] sm:px-6'>
      <header className='mb-7 print:hidden'>
        <h1 className='text-[38px] font-black leading-[1.08] tracking-[-1.4px] sm:text-[48px] lg:text-[56px]'>
          Export your roadmap
        </h1>
        <p className='mt-3 text-[16px] text-[#7a6d5d] sm:text-[18px]'>
          Three pages, ready to print or attach to an application.
        </p>
      </header>

      <div className='grid grid-cols-1 items-start gap-8 lg:grid-cols-[320px_minmax(0,1fr)] print:block'>
        <aside className='rounded-[26px] border border-[#eadbc1] bg-[#efe2c9] p-6 sm:p-7 print:hidden'>
          <h2 className='mb-3 text-[12px] font-bold uppercase tracking-[1.2px] text-[#c18454]'>Include</h2>
          <div className='divide-y divide-[#e3d4bb]'>
            <Switch label='Readiness score and summary' checked={sections.readiness} onChange={() => toggleSection('readiness')} />
            <Switch label='Full gap analysis' checked={sections.gapAnalysis} onChange={() => toggleSection('gapAnalysis')} />
            <Switch label='Week-by-week plan' checked={sections.weeklyPlan} onChange={() => toggleSection('weeklyPlan')} />
            <Switch label='Resource links' checked={sections.resourceLinks} onChange={() => toggleSection('resourceLinks')} />
            <Switch label='Peer comparison' checked={sections.peerComparison} onChange={() => toggleSection('peerComparison')} />
          </div>

          <div className='mt-5'>
            <h2 className='mb-3 text-[12px] font-bold uppercase tracking-[1.2px] text-[#c18454]'>Layout</h2>
            <div className='inline-flex rounded-full border border-[#d7c8ad] p-1' role='group' aria-label='Report layout'>
              {['Warm', 'Plain', 'Compact'].map((option) => (
                <button
                  key={option}
                  type='button'
                  aria-pressed={layout === option}
                  onClick={() => setLayout(option)}
                  className={`rounded-full px-3 py-2 text-[13px] transition ${layout === option ? 'bg-white text-[#443b30] shadow-sm' : 'text-[#796e5e] hover:bg-white/50'}`}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>

          <div className='mt-5 flex items-center justify-between border-t border-[#e3d4bb] pt-4 text-[13px] text-[#796e5e]'>
            <span>Estimated size</span>
            <span>{pageCount} pages · {pageCount * 160} KB</span>
          </div>
          <button
            type='button'
            onClick={() => window.print()}
            className='mt-5 h-12 w-full rounded-full bg-[#c77740] text-[15px] font-bold text-white transition hover:bg-[#ae6334]'
          >
            Download PDF
          </button>
          <button type='button' className='mt-3 h-12 w-full rounded-full border border-[#d7c8ad] bg-transparent text-[14px] font-bold text-[#51483c] transition hover:bg-white/40'>
            Email it to me
          </button>
        </aside>

        <div className='space-y-5 print:space-y-0'>
          <ReportPage page={1} pageCount={pageCount} layout={layout}>
            <div className='flex items-start justify-between gap-4 border-b border-[#e9decb] pb-5 sm:pb-6'>
              <div>
                <p className='font-black text-[#a65f37]'>Waypoint</p>
                <h2 className='mt-2 text-[25px] font-black leading-tight sm:text-[32px]'>Ravi Khanal</h2>
                <p className='mt-2 text-[12px] text-[#817665] sm:text-[13px]'>AI / ML Engineer track · 8 week roadmap · Sept 2026</p>
              </div>
              {sections.readiness && (
                <div className='shrink-0 text-right'>
                  <p className='text-[30px] font-black leading-none sm:text-[36px]'>78%</p>
                  <p className='mt-1 text-[10px] uppercase tracking-[1px] text-[#a59a89]'>Job ready</p>
                </div>
              )}
            </div>

            {sections.peerComparison && (
              <p className='mt-4 rounded-lg bg-[#f3efe7] px-3 py-2 text-[12px] text-[#786d5e]'>
                Peer comparison · median readiness score: 61%
              </p>
            )}

            {sections.gapAnalysis && (
              <section className='mt-6 sm:mt-7'>
                <h3 className='mb-4 text-[11px] font-bold uppercase tracking-[1.1px] text-[#b77d50]'>Skill gap summary</h3>
                <div className='space-y-3'>
                  {skillGaps.map(({ skill, score, complete }) => (
                    <div key={skill} className='grid grid-cols-[minmax(0,1fr)_minmax(90px,1.3fr)_34px] items-center gap-3'>
                      <span className='text-[11px] text-[#544b40] sm:text-[13px]'>{skill}</span>
                      <div className='h-[8px] overflow-hidden rounded-full bg-[#ece5d9]' role='meter' aria-label={`${skill} readiness`} aria-valuemin='0' aria-valuemax='100' aria-valuenow={score}>
                        <div className={`h-full rounded-full ${complete ? 'bg-[#829367]' : 'bg-[#c77740]'}`} style={{ width: `${score}%` }} />
                      </div>
                      <span className='text-right text-[10px] text-[#8b806d]'>{score}%</span>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {sections.gapAnalysis && (
              <div className='mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3'>
                {[
                  ['You have · 12', 'Data handling and scripting are solid and well evidenced across six projects.', 'bg-[#eff6df]'],
                  ['Partial · 7', 'Coursework-level exposure. Needs one substantial project each to count.', 'bg-[#f5f1e8]'],
                  ['Missing · 11', 'No signal at all. This is where the eight-week plan spends its time.', 'bg-[#fff1e9]'],
                ].map(([title, detail, color]) => (
                  <div key={title} className={`rounded-[16px] p-3 ${color}`}>
                    <p className='text-[11px] font-semibold text-[#887b68]'>{title}</p>
                    <p className='mt-2 text-[10px] leading-relaxed text-[#62594d]'>{detail}</p>
                  </div>
                ))}
              </div>
            )}
          </ReportPage>

          {sections.weeklyPlan && [weeks.slice(0, 4), weeks.slice(4)].map((pageWeeks, pageIndex) => (
            <ReportPage key={pageIndex} page={pageIndex + 2} pageCount={pageCount} layout={layout}>
              <div className='border-b border-[#e9decb] pb-4'>
                <p className='text-[11px] font-bold uppercase tracking-[1.2px] text-[#b77d50]'>
                  Weeks {pageIndex * 4 + 1} – {pageIndex * 4 + 4}
                </p>
              </div>
              <div className='divide-y divide-[#e9decb]'>
                {pageWeeks.map(({ week, title, subtitle, project, resources: weekResources }) => (
                  <section key={week} className='py-5 sm:py-6'>
                    <div className='flex items-start gap-3'>
                      <span className='flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#ffe1d1] text-[13px] font-black'>{week}</span>
                      <div className='min-w-0'>
                        <h3 className='text-[15px] font-black leading-snug sm:text-[17px]'>{title}</h3>
                        <p className='mt-1 text-[11px] leading-relaxed text-[#7c7162] sm:text-[12px]'>{subtitle}</p>
                        <p className='mt-2 text-[11px] leading-relaxed text-[#a9653d] sm:text-[12px]'>
                          <span className='font-semibold'>Project · </span>{project}
                        </p>
                        {sections.resourceLinks && (
                          <p className='mt-1 text-[10px] leading-relaxed text-[#817665] sm:text-[11px]'>{weekResources}</p>
                        )}
                      </div>
                    </div>
                  </section>
                ))}
              </div>
            </ReportPage>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ExportPage
