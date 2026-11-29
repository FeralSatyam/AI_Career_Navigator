import React from 'react'

const skillPopularity = [
  { skill: 'PyTorch', students: 431, color: 'bg-[#c77740]' },
  { skill: 'Hugging Face', students: 386, color: 'bg-[#c77740]' },
  { skill: 'MLflow', students: 288, color: 'bg-[#829367]' },
  { skill: 'FastAPI', students: 240, color: 'bg-[#829367]' },
  { skill: 'LangChain', students: 198, color: 'bg-[#829367]' },
  { skill: 'DVC', students: 121, color: 'bg-[#829367]' },
]

const peers = [
  { initials: 'SM', name: 'Student 8842', week: 'Week 5', readiness: '81%', tone: 'bg-[#fae4d7]' },
  { initials: 'AP', name: 'Student 2210', week: 'Week 4', readiness: '76%', tone: 'bg-[#e6edd8]' },
  { initials: 'RK', name: 'You', week: 'Week 3', readiness: '73%', tone: 'bg-[#c77740]', current: true },
  { initials: 'JT', name: 'Student 5031', week: 'Week 3', readiness: '69%', tone: 'bg-[#e9e2d5]' },
  { initials: 'NB', name: 'Student 7714', week: 'Week 6', readiness: '88%', tone: 'bg-[#e6edd8]' },
]

const resources = [
  { title: 'fast.ai Practical Deep Learning', detail: 'Used by 702 students · weeks 3–4', rating: '4.8 / 5' },
  { title: 'Hugging Face NLP course', detail: 'Used by 588 students · week 4', rating: '4.7 / 5' },
  { title: 'Made With ML — MLOps', detail: 'Used by 331 students · week 7', rating: '4.5 / 5' },
]

const CommunityPage = () => {
  return (
    <section className='mx-auto w-full max-w-[1280px] px-4 pb-12 pt-6 font-scoutie text-[#282118] sm:px-6'>
      <div className='inline-flex rounded-full bg-[#e8efd9] px-4 py-2 text-[12px] font-semibold text-[#72834f] sm:text-[13px]'>
        AI / ML track
      </div>

      <header className='mt-3'>
        <h1 className='text-[38px] font-black leading-[1.08] tracking-[-1.4px] sm:text-[48px] lg:text-[56px]'>
          What everyone else is learning
        </h1>
        <p className='mt-3 max-w-[640px] text-[16px] leading-relaxed text-[#7a6d5d] sm:text-[18px]'>
          Anonymised from 1,284 students on the same track. Useful for sanity-
          <br className='hidden sm:block' /> checking your pace.
        </p>
      </header>

      <div className='mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4'>
        {[
          { value: '1,284', label: 'students on the AI / ML track', style: 'bg-[#efe2c9]' },
          { value: '61%', label: 'median readiness score', style: 'bg-[#efe2c9]' },
          { value: 'Week 4', label: 'where most people stall', style: 'bg-[#fff3eb]' },
          { value: 'PyTorch', label: 'most-added skill this week', style: 'bg-[#eff6df]' },
        ].map(({ value, label, style }) => (
          <article key={label} className={`flex min-h-[126px] flex-col justify-center rounded-[26px] border border-[#eadbc1] px-6 py-5 sm:min-h-[140px] sm:px-7 ${style}`}>
            <p className='text-[28px] font-black leading-tight tracking-[-0.7px] sm:text-[34px]'>{value}</p>
            <p className='mt-2 text-[14px] leading-snug text-[#796e5e] sm:text-[15px]'>{label}</p>
          </article>
        ))}
      </div>

      <div className='mt-6 grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)]'>
        <section className='rounded-[26px] border border-[#eadbc1] bg-[#efe2c9] p-6 sm:p-7' aria-labelledby='skills-heading'>
          <h2 id='skills-heading' className='mb-5 text-[12px] font-bold uppercase tracking-[1.2px] text-[#c18454]'>
            Most-added skills this week
          </h2>
          <div className='space-y-4'>
            {skillPopularity.map(({ skill, students, color }) => (
              <div key={skill} className='grid grid-cols-[98px_minmax(0,1fr)_42px] items-center gap-3 sm:grid-cols-[128px_minmax(0,1fr)_48px] sm:gap-4'>
                <span className='text-[14px] text-[#51483c] sm:text-[15px]'>{skill}</span>
                <div
                  className='h-[13px] overflow-hidden rounded-full bg-[#ddd2bd]'
                  role='meter'
                  aria-label={`${skill} added by students`}
                  aria-valuemin='0'
                  aria-valuemax='431'
                  aria-valuenow={students}
                >
                  <div className={`h-full rounded-full ${color}`} style={{ width: `${(students / 431) * 100}%` }} />
                </div>
                <span className='text-right text-[13px] text-[#857966]'>{students}</span>
              </div>
            ))}
          </div>
        </section>

        <section className='rounded-[26px] border border-[#eadbc1] bg-[#efe2c9] p-6 sm:p-7' aria-labelledby='peers-heading'>
          <h2 id='peers-heading' className='mb-5 text-[12px] font-bold uppercase tracking-[1.2px] text-[#c18454]'>
            Peers near your level
          </h2>
          <div className='grid grid-cols-[minmax(0,1fr)_72px_62px] gap-3 border-b border-[#dfd0b6] px-1 pb-3 text-[11px] font-bold uppercase tracking-[0.8px] text-[#8b806d] sm:grid-cols-[minmax(0,1fr)_92px_76px]'>
            <span>Student</span>
            <span>Week</span>
            <span>Ready</span>
          </div>
          <div>
            {peers.map(({ initials, name, week, readiness, tone, current }) => (
              <div key={name} className={`grid min-h-[58px] grid-cols-[minmax(0,1fr)_72px_62px] items-center gap-3 border-b border-[#e5d7bf] px-1 sm:grid-cols-[minmax(0,1fr)_92px_76px] ${current ? 'font-semibold' : ''}`}>
                <div className='flex min-w-0 items-center gap-3'>
                  <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[11px] font-black ${tone} ${current ? 'text-white' : 'text-[#51483c]'}`}>
                    {initials}
                  </span>
                  <span className='truncate text-[13px] text-[#51483c] sm:text-[14px]'>{name}</span>
                </div>
                <span className='text-[12px] text-[#796e5e] sm:text-[13px]'>{week}</span>
                <span className={`w-fit rounded-full px-2.5 py-1 text-[11px] font-bold ${current ? 'bg-[#fff3eb] text-[#ad6338]' : 'bg-[#f3f5e8] text-[#71834f]'}`}>
                  {readiness}
                </span>
              </div>
            ))}
          </div>
          <p className='mt-4 text-[12px] text-[#8b806d]'>Peer profiles are anonymised.</p>
        </section>
      </div>

      <section className='mt-6 rounded-[28px] border border-[#dce7c7] bg-[#e6efd3] p-6 sm:p-7' aria-labelledby='resources-heading'>
        <h2 id='resources-heading' className='mb-5 text-[12px] font-bold uppercase tracking-[1.2px] text-[#788652]'>
          Resources peers rated highest
        </h2>
        <div className='grid grid-cols-1 gap-4 md:grid-cols-3'>
          {resources.map(({ title, detail, rating }) => (
            <article key={title} className='min-h-[128px] rounded-[24px] border border-[#eadbc1] bg-[#f5ead8] px-5 py-5 sm:px-6'>
              <h3 className='text-[16px] font-black leading-snug sm:text-[17px]'>{title}</h3>
              <p className='mt-2 text-[13px] text-[#7a6d5d]'>{detail}</p>
              <span className='mt-3 inline-flex rounded-full bg-[#fff7ef] px-3 py-1 text-[12px] font-semibold text-[#a66743]'>
                {rating}
              </span>
            </article>
          ))}
        </div>
      </section>
    </section>
  )
}

export default CommunityPage
