import React, { useState } from 'react'

const roadmapWeeks = [
  { week: 1, title: 'The maths you actually use', subtitle: 'Linear algebra, gradients and probability, applied', tag: 'Foundation', hours: '7 hrs' },
  { week: 2, title: 'Classical ML, done properly', subtitle: 'Pipelines, validation and honest metrics', tag: 'Foundation', hours: '8 hrs' },
  { week: 3, title: 'Deep learning foundations', subtitle: 'PyTorch tensors, autograd, training loops', tag: 'Core gap', hours: '9 hrs' },
  { week: 4, title: 'Transformers and NLP', subtitle: 'Attention, tokenisation, fine-tuning', tag: 'Core gap', hours: '9 hrs' },
  { week: 5, title: 'Experiment tracking and evaluation', subtitle: 'Reproducibility, baselines, error analysis', tag: 'Core gap', hours: '7 hrs' },
  { week: 6, title: 'Serving models', subtitle: 'FastAPI, Docker, latency budgets', tag: 'Core gap', hours: '8 hrs' },
  { week: 7, title: 'MLOps and pipelines', subtitle: 'Data versioning, CI, drift monitoring', tag: 'Polish', hours: '8 hrs' },
  { week: 8, title: 'LLM applications and interview prep', subtitle: 'RAG, embeddings, evals, telling the story', tag: 'Polish', hours: '7 hrs' },
]

const planGaps = [
  ['Maths foundations', 'wk 1'],
  ['Classical ML rigor', 'wk 2'],
  ['Deep learning', 'wk 3–4'],
  ['Experiment tracking', 'wk 5'],
  ['Deployment', 'wk 6'],
  ['MLOps', 'wk 7'],
  ['LLM applications', 'wk 8'],
]

const RoadmapPage = () => {
  const [weekThreeComplete, setWeekThreeComplete] = useState(false)

  return (
    <section className='mx-auto w-full max-w-[1280px] px-4 pb-12 pt-6 font-scoutie text-[#282118] sm:px-6'>
      <div className='mb-3 inline-flex rounded-full bg-[#e8efd9] px-4 py-2 text-[12px] font-semibold text-[#72834f] sm:text-[13px]'>
        Step 3 of 8&nbsp; · &nbsp;8 weeks&nbsp; · &nbsp;8 hrs / week
      </div>

      <div className='flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between'>
        <div>
          <h1 className='text-[38px] font-black leading-[1.08] tracking-[-1.4px] sm:text-[48px] lg:text-[56px]'>
            From 78% to interview-ready
          </h1>
          <p className='mt-3 max-w-[680px] text-[16px] leading-relaxed text-[#7a6d5d] sm:text-[18px]'>
            Every week closes one named gap and ends in something you can show. All
            <br className='hidden sm:block' /> resources are free.
          </p>
        </div>
        <div className='flex flex-wrap gap-3 lg:pb-1'>
          <button type='button' className='rounded-full border border-[#dfceb0] bg-[#fffaf2] px-5 py-3 text-[14px] font-bold text-[#5d5142] transition hover:bg-white'>
            See what peers are doing
          </button>
          <button type='button' onClick={() => window.print()} className='rounded-full bg-[#c77740] px-6 py-3 text-[14px] font-bold text-white transition hover:bg-[#ae6334]'>
            ↓&nbsp; Export PDF
          </button>
        </div>
      </div>

      <div className='mt-8 grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,2.1fr)_minmax(320px,0.9fr)]'>
        <div className='space-y-4'>
          {roadmapWeeks.map(({ week, title, subtitle, tag, hours }) => {
            const isExpanded = week === 3
            const isComplete = week === 3 && weekThreeComplete

            return (
              <article key={week} className={`overflow-hidden rounded-[24px] border border-[#eadbc1] transition-colors ${isExpanded ? 'bg-[#eadcc2]' : 'bg-[#f0e3ca]'}`}>
                <div className='flex min-h-[84px] w-full items-center gap-4 px-5 py-4 text-left sm:px-6'>
                  <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-[16px] font-black ${isComplete ? 'bg-[#8b9b66] text-white' : isExpanded ? 'bg-[#c77740] text-white' : 'bg-[#f8f0e2] text-[#54483a]'}`}>
                    {isComplete ? '✓' : week}
                  </span>
                  <span className='min-w-0 flex-1'>
                    <span className='block text-[17px] font-black leading-snug sm:text-[19px]'>{title}</span>
                    <span className='mt-1 block text-[13px] leading-snug text-[#776c5e] sm:text-[14px]'>{subtitle}</span>
                  </span>
                  <span className={`hidden shrink-0 rounded-full px-3 py-1 text-[11px] font-semibold sm:inline-flex ${tag === 'Foundation' ? 'bg-white/80 text-[#817561]' : tag === 'Polish' ? 'bg-[#e6eedb] text-[#71834f]' : 'bg-[#fff8f1] text-[#b5683c]'}`}>
                    {tag}
                  </span>
                  <span className='shrink-0 text-[12px] text-[#8b806d] sm:text-[13px]'>{hours}</span>
                </div>

                {isExpanded && (
                  <div className='border-t border-[#ddcdb1] px-5 pb-6 pt-5 sm:px-7'>
                    <div className='grid gap-7 md:grid-cols-[1fr_1fr]'>
                      <div>
                        <p className='mb-3 text-[11px] font-bold uppercase tracking-[1.2px] text-[#c77740]'>Learn</p>
                        <ul className='space-y-2 text-[14px] leading-relaxed text-[#51483c]'>
                          <li className='flex gap-2'><span className='text-[#c77740]'>—</span><span>Tensors, devices and autograd</span></li>
                          <li className='flex gap-2'><span className='text-[#c77740]'>—</span><span>Writing a training loop you understand line by line</span></li>
                          <li className='flex gap-2'><span className='text-[#c77740]'>—</span><span>CNNs, augmentation and overfitting</span></li>
                          <li className='flex gap-2'><span className='text-[#c77740]'>—</span><span>Learning rates, schedulers and early stopping</span></li>
                        </ul>

                        <p className='mb-2 mt-5 text-[11px] font-bold uppercase tracking-[1.2px] text-[#c77740]'>Free resources</p>
                        <ul className='space-y-1.5 text-[13px]'>
                          <li><a className='text-[#a9653d] underline decoration-[#d9ae8c] underline-offset-2 hover:text-[#814c2e]' href='https://pytorch.org/tutorials/beginner/deep_learning_60min_blitz.html' target='_blank' rel='noreferrer'>›&nbsp; PyTorch — 60 Minute Blitz</a></li>
                          <li><a className='text-[#a9653d] underline decoration-[#d9ae8c] underline-offset-2 hover:text-[#814c2e]' href='https://course.fast.ai/' target='_blank' rel='noreferrer'>›&nbsp; fast.ai Practical Deep Learning, part 1</a></li>
                          <li><a className='text-[#a9653d] underline decoration-[#d9ae8c] underline-offset-2 hover:text-[#814c2e]' href='https://colab.research.google.com/' target='_blank' rel='noreferrer'>›&nbsp; Google Colab free GPU</a></li>
                        </ul>
                      </div>

                      <div>
                        <p className='mb-3 text-[11px] font-bold uppercase tracking-[1.2px] text-[#c77740]'>Mini project</p>
                        <h2 className='text-[18px] font-black'>Image classifier from scratch</h2>
                        <p className='mt-2 text-[14px] leading-relaxed text-[#776c5e]'>
                          Train, tune and document a classifier on a small dataset. Keep a log of every experiment and what you changed.
                        </p>
                        <div className='mt-3 flex flex-wrap gap-2'>
                          {['PyTorch', 'CNNs', 'Training loops'].map((skill) => (
                            <span key={skill} className='rounded-full border border-[#d7a47e] px-3 py-1 text-[11px] font-medium text-[#a9653d]'>{skill}</span>
                          ))}
                        </div>
                        <button
                          type='button'
                          onClick={() => setWeekThreeComplete(!weekThreeComplete)}
                          className={`mt-4 rounded-full border px-5 py-2.5 text-[13px] font-bold transition ${isComplete ? 'border-[#a7b48a] bg-[#e8eedc] text-[#657747]' : 'border-[#d7c7aa] bg-white/40 text-[#51483c] hover:bg-white/70'}`}
                        >
                          {isComplete ? 'Week marked complete ✓' : 'Mark week complete'}
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </article>
            )
          })}
        </div>

        <aside className='space-y-4 lg:sticky lg:top-6'>
          <section className='rounded-[24px] border border-[#eadbc1] bg-[#efe2c9] p-6 sm:p-7' aria-labelledby='readiness-heading'>
            <p id='readiness-heading' className='text-[11px] font-bold uppercase tracking-[1.2px] text-[#b07a4c]'>Projected readiness</p>
            <p className='mt-3 text-[40px] font-black leading-none tracking-[-1.5px] sm:text-[46px]'>
              94% <span className='text-[16px] font-semibold tracking-normal text-[#786c5b]'>by week 8</span>
            </p>
            <svg className='mt-4 h-[100px] w-full' viewBox='0 0 320 100' role='img' aria-label='Projected readiness increases through week 8'>
              <line x1='8' y1='82' x2='312' y2='82' stroke='#deceb1' strokeWidth='1' />
              <path d='M10 72 C58 68 82 57 125 50 S205 30 302 12' fill='none' stroke='#c77740' strokeWidth='4' strokeLinecap='round' />
              <circle cx='302' cy='12' r='5' fill='#c77740' />
            </svg>
            <p className='mt-1 text-[13px] leading-relaxed text-[#817460]'>Assumes 8 hours a week and every mini project shipped.</p>
          </section>

          <section className='rounded-[24px] border border-[#eadbc1] bg-[#f5ead8] p-6 sm:p-7' aria-labelledby='gaps-heading'>
            <h2 id='gaps-heading' className='mb-3 text-[11px] font-bold uppercase tracking-[1.2px] text-[#b07a4c]'>Gaps this plan closes</h2>
            <ul className='divide-y divide-[#e7dac5]'>
              {planGaps.map(([gap, week]) => (
                <li key={gap} className='flex items-center justify-between gap-4 py-3 text-[13px] text-[#544b40]'>
                  <span>{gap}</span>
                  <span className='shrink-0 text-[12px] text-[#8b806d]'>{week}</span>
                </li>
              ))}
            </ul>
          </section>
        </aside>
      </div>
    </section>
  )
}

export default RoadmapPage
