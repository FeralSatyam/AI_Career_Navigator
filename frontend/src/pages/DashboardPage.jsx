import React, { useEffect, useState } from 'react'
import axios from 'axios';

const DashboardPage = () => {
  const [items, setItems] = useState(null);

  const token = localStorage.getItem('userToken');

  useEffect(() => {
    const fetchItems = async() => {
      const response = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/items/getItems`, {
        headers: {
          Authorization: `Bearer ${token}`
        } 
      })
      
      if(response && response.data) {
        setItems(response.data.data);
      }
    
    }
    fetchItems()
  }, [])

  return (
    <section className='mx-auto w-full max-w-[1280px] px-4 pb-12 pt-6 font-scoutie text-[#282118] sm:px-6'>
      <div className='flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-end'>
        <div>
          <h1 className='text-[36px] font-[600] leading-tight tracking-[-1.5px] sm:text-[48px] lg:text-[56px]'>
            Good to see you, {items?.full_name}
          </h1>
          <p className='mt-3 text-[17px] text-[#7a6d5d] sm:text-[19px]'>
            Week 3 of 8 · AI / ML Engineer track · 14 day streak
          </p>
        </div>
        <button type='button' className='mb-[-1px] rounded-full bg-[#c77740] px-[26px] py-[14px] text-[16px] font-bold text-white'>
          Continue week 3
        </button>
      </div>

      <div className='mt-9 grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,2.1fr)_minmax(340px,1fr)]'>
        <div className='space-y-6'>
          <div className='grid min-h-[250px] grid-cols-1 items-center rounded-[24px] border border-[#eadbc1] bg-[#fffaf2] px-5 sm:grid-cols-[220px_1fr] lg:grid-cols-[260px_1fr]'>
            <div className='relative flex h-[200px] items-center justify-center'>
              <div
                className='relative h-[180px] w-[180px] rounded-full'
                style={{ background: 'conic-gradient(#c77740 0deg 259deg, #eadcca 259deg 360deg)' }}
              >
                <div className='absolute inset-[16px] rounded-full bg-[#fffaf2]' />
                <div className='absolute inset-0 flex flex-col items-center justify-center'>
                  <span className='text-[50px] font-black leading-none tracking-[-2px]'>73%</span>
                  <span className='mt-2 text-[13px] font-bold text-[#b18a67]'>READY</span>
                </div>
              </div>
            </div>

            <div className='pr-3'>
              <p className='mb-4 text-center text-[12px] font-semibold uppercase tracking-[1.3px] text-[#c49a73]'>
                Readiness over time
              </p>
              <svg className='h-[100px] w-full overflow-visible' viewBox='0 0 290 66' role='img' aria-label='Readiness trend'>
                <line x1='8' y1='52' x2='282' y2='52' stroke='#e7dac5' strokeWidth='1' />
                <line x1='8' y1='23' x2='282' y2='23' stroke='#e7dac5' strokeWidth='1' strokeDasharray='3 5' />
                <path d='M8 45 C55 46, 62 43, 102 38 C145 33, 162 25, 220 17' fill='none' stroke='#c77740' strokeWidth='3' strokeLinecap='round' />
                <circle cx='220' cy='17' r='5' fill='#c77740' />
                <path d='M220 17 C238 14, 256 10, 282 7' fill='none' stroke='#6d904f' strokeWidth='2.5' strokeDasharray='5 5' />
                <text x='176' y='8' fill='#685c4d' fontSize='10'>target 94% by week 8</text>
              </svg>
              <div className='mt-1 flex justify-between border-t border-[#ede2cf] pt-[16px] text-[13px] text-[#806f5a]'>
                <span>Started at 62%</span>
                <span>+16 pts in 3 weeks</span>
                <span>Median peer: 61%</span>
              </div>
            </div>
          </div>

          <div className='rounded-[24px] border border-[#eadbc1] bg-[#fffaf2] px-4 pb-4 pt-[26px]'>
            <p className='mb-4 px-[12px] text-[13px] font-semibold uppercase tracking-[1.2px] text-[#c49a73]'>
              This week's checklist
            </p>
            <div className='space-y-3'>
              {[
                ['done', 'Watch: autograd and the training loop', '45 min'],
                ['done', 'Read: PyTorch 60 Minute Blitz, parts 1–3', '1 hr'],
                ['active', 'Build: training loop on CIFAR-10 subset', '3 hrs'],
                ['todo', 'Write: experiment log for five runs', '40 min'],
              ].map(([state, label, time]) => (
                <div key={label} className='flex h-[68px] items-center rounded-[14px] border border-[#e9decb] bg-[#fffdf8] px-5'>
                  <span className={`mr-4 flex h-[24px] w-[24px] items-center justify-center rounded-full text-[15px] ${state === 'done' ? 'bg-[#9a9a62] text-white' : state === 'active' ? 'border-[3px] border-[#d07d48] bg-white' : 'border border-[#d9cdb6] bg-white'}`}>
                    {state === 'done' ? '✓' : ''}
                  </span>
                  <span className='flex-1 text-[16px] text-[#564d42]'>{label}</span>
                  <span className='text-[14px] text-[#9b8d78]'>{time}</span>
                </div>
              ))}
            </div>
          </div>

          <div className='grid grid-cols-1 gap-4 sm:grid-cols-3'>
            {[
              ['Deep learning', '30% → 44%', '+14 this week'],
              ['Hours logged', '6.5 / 8', 'on pace'],
              ['Projects shipped', '2 of 3', 'next: week 3'],
            ].map(([title, value, detail]) => (
              <div key={title} className='min-h-[140px] rounded-[22px] border border-[#eadbc1] bg-[#fffaf2] px-5 pt-5'>
                <p className='text-[14px] text-[#9b8d78]'>{title}</p>
                <p className='mt-3 text-[27px] font-black'>{value}</p>
                <p className='mt-2 text-[13px] text-[#c77740]'>{detail}</p>
              </div>
            ))}
          </div>
        </div>

        <aside className='overflow-hidden rounded-[24px] border border-[#eadbc1] bg-[#fffaf2]'>
          <div className='border-b border-[#eadbc1] px-6 pt-7'>
            <p className='mb-5 text-[12px] font-semibold uppercase tracking-[1.2px] text-[#c49a73]'>
              Next best actions
            </p>
            {[
              ['Finish the CIFAR-10 training loop', 'The last blocking item before week 4’s fine-tuning work.', '+6 pts'],
              ['Add PyTorch to your resume with a link', 'You now have evidence. The claim currently reads as unsupported.', '+3 pts'],
              ['Start MLflow a week early', 'Peers who track experiments from week 3 finish 1.4 weeks sooner.', '+2 pts'],
            ].map(([title, body, points]) => (
              <div key={title} className='border-t border-[#eee3d1] py-5 first:border-t-0'>
                <p className='text-[17px] font-black leading-[1.3]'>{title}</p>
                <p className='mt-2 text-[13px] leading-[1.55] text-[#776c5e]'>{body}</p>
                <span className='mt-3 inline-block rounded-full border border-[#eadbc1] px-3 py-1 text-[12px] text-[#6f634f]'>{points}</span>
              </div>
            ))}
          </div>
          <div className='bg-[#edf1df] px-6 pb-5 pt-6'>
            <p className='mb-5 text-[12px] font-semibold uppercase tracking-[1.2px] text-[#b09a66]'>
              Shipped so far
            </p>
            <div className='mb-4 rounded-[14px] bg-white/70 px-4 py-4'>
              <p className='text-[16px] font-black'>Linear regression from scratch</p>
              <p className='mt-2 text-[13px] text-[#8b806d]'>Week 1 · NumPy · 42 stars in class</p>
            </div>
            <div className='mb-4 rounded-[14px] bg-white/70 px-4 py-4'>
              <p className='text-[16px] font-black'>Churn model, leak-free pipeline</p>
              <p className='mt-2 text-[13px] text-[#8b806d]'>Week 2 · scikit-learn · write-up included</p>
            </div>
            <button type='button' className='h-[50px] w-full rounded-full border border-[#cad4a7] bg-white/70 text-[15px] font-black'>
              Export portfolio PDF
            </button>
          </div>
        </aside>
      </div>
    </section>
  )
}

export default DashboardPage
