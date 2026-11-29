import React from 'react'
import { Link } from 'react-router-dom'

const skillGroups = [
  {
    title: 'You have',
    count: 12,
    tone: 'bg-[#eff6df]',
    skills: ['Python', 'Pandas', 'NumPy', 'SQL', 'Matplotlib', 'Jupyter', 'Git', 'Linux'],
  },
  {
    title: 'Partial',
    count: 7,
    tone: 'bg-[#f7f3eb]',
    skills: ['scikit-learn', 'PyTorch', 'Statistics', 'Flask', 'Data cleaning'],
  },
  {
    title: 'Missing',
    count: 11,
    tone: 'bg-[#fff1e9]',
    skills: ['Transformers', 'MLflow', 'Docker', 'FastAPI', 'DVC', 'RAG', 'Vector DBs', 'Drift monitoring'],
  },
]

const competency = [
  { skill: 'Python & data wrangling', score: 88, expected: 76, strong: true },
  { skill: 'Statistics & probability', score: 62, expected: 75 },
  { skill: 'Classical ML', score: 55, expected: 78 },
  { skill: 'Deep learning', score: 30, expected: 85 },
  { skill: 'Experimentation & evaluation', score: 35, expected: 75 },
  { skill: 'Deployment & MLOps', score: 15, expected: 62 },
  { skill: 'Cloud & infrastructure', score: 25, expected: 65 },
]

const evidence = [
  { skill: 'Python', proof: '6 projects, 2 with test suites', signal: 'Well evidenced', tone: 'bg-[#eff6df] text-[#71834f]' },
  { skill: 'scikit-learn', proof: 'Final year project — churn prediction', signal: 'Single project', tone: 'bg-[#f7f3eb] text-[#796e5e]' },
  { skill: 'PyTorch', proof: 'Listed under skills, no project', signal: 'Claim only', tone: 'bg-[#f7f3eb] text-[#796e5e]' },
  { skill: 'Model deployment', proof: 'Not found in resume', signal: 'No signal', tone: 'bg-[#fff1e9] text-[#ad6338]' },
]

const GapAnalysisPage = () => {
  return (
    <section className='mx-auto w-full max-w-[1280px] px-4 pb-12 pt-6 font-scoutie text-[#282118] sm:px-6'>
      <div className='flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between'>
        <div>
          <div className='mb-3 inline-flex rounded-full bg-[#fff3eb] px-4 py-2 text-[12px] font-semibold text-[#a66743] sm:text-[13px]'>
            Step 2 of 3 · AI / ML Engineer
          </div>
          <h1 className='text-[38px] font-black leading-[1.08] tracking-[-1.4px] sm:text-[48px] lg:text-[56px]'>
            Your skill gap, in full
          </h1>
          <p className='mt-3 max-w-[660px] text-[16px] leading-relaxed text-[#7a6d5d] sm:text-[18px]'>
            Measured against 412 junior AI/ML postings and the skills their descriptions ask for by name.
          </p>
        </div>
        <Link to='/roadmap' className='inline-flex shrink-0 items-center justify-center rounded-full bg-[#c77740] px-6 py-3 text-[15px] font-bold text-white transition hover:bg-[#ae6334]'>
          Build my roadmap
        </Link>
      </div>

      <div className='mt-8 grid grid-cols-1 items-start gap-6 lg:grid-cols-[270px_minmax(0,1fr)]'>
        <aside className='rounded-[26px] border border-[#eadbc1] bg-[#efe2c9] p-6 sm:p-7'>
          <div className='mx-auto flex h-[190px] w-[190px] items-center justify-center rounded-full' style={{ background: 'conic-gradient(#c77740 0deg 281deg, #ded3c0 281deg 360deg)' }}>
            <div className='flex h-[158px] w-[158px] flex-col items-center justify-center rounded-full bg-[#efe2c9]'>
              <span className='text-[48px] font-black leading-none tracking-[-2px]'>78%</span>
              <span className='mt-2 text-[11px] font-semibold uppercase tracking-[1px] text-[#a59a89]'>Job ready</span>
            </div>
          </div>
          <p className='mt-5 text-center text-[14px] leading-relaxed text-[#746958]'>
            Strong Python and data handling. The whole gap sits in deep learning and getting models into production.
          </p>
          <dl className='mt-5 divide-y divide-[#dfd0b6] border-t border-[#dfd0b6]'>
            {[
              ['Skill coverage', '19 / 50'],
              ['Project evidence', 'Moderate'],
              ['Vs. median peer', '+17 pts'],
            ].map(([label, value]) => (
              <div key={label} className='flex items-center justify-between gap-3 py-3 text-[13px]'>
                <dt className='text-[#796e5e]'>{label}</dt>
                <dd className='font-bold text-[#51483c]'>{value}</dd>
              </div>
            ))}
          </dl>
        </aside>

        <div className='space-y-5'>
          <div className='grid grid-cols-1 gap-4 sm:grid-cols-3'>
            {skillGroups.map(({ title, count, tone, skills }) => (
              <section key={title} className={`min-h-[170px] rounded-[24px] border border-[#eadbc1] p-5 sm:p-6 ${tone}`} aria-labelledby={`skills-${title.toLowerCase().replaceAll(' ', '-')}`}>
                <div className='flex items-center justify-between gap-3'>
                  <h2 id={`skills-${title.toLowerCase().replaceAll(' ', '-')}`} className='text-[16px] font-black'>{title}</h2>
                  <span className='text-[18px] font-black text-[#857966]'>{count}</span>
                </div>
                <div className='mt-4 flex flex-wrap gap-x-4 gap-y-2'>
                  {skills.map((skill) => (
                    <span key={skill} className='text-[12px] text-[#655b4e]'>{skill}</span>
                  ))}
                </div>
              </section>
            ))}
          </div>

          <section className='rounded-[26px] border border-[#eadbc1] bg-[#efe2c9] p-6 sm:p-7' aria-labelledby='competency-heading'>
            <h2 id='competency-heading' className='mb-5 text-[12px] font-bold uppercase tracking-[1.2px] text-[#c18454]'>
              Competency breakdown
            </h2>
            <div className='space-y-4'>
              {competency.map(({ skill, score, expected, strong }) => (
                <div key={skill} className='grid grid-cols-[minmax(110px,1fr)_minmax(0,1.5fr)_38px] items-center gap-3 sm:grid-cols-[minmax(150px,1fr)_minmax(0,1.7fr)_42px] sm:gap-4'>
                  <span className='text-[12px] leading-snug text-[#51483c] sm:text-[14px]'>{skill}</span>
                  <div className='relative h-[12px] rounded-full bg-[#ddd2bd]' role='meter' aria-label={`${skill} competency`} aria-valuemin='0' aria-valuemax='100' aria-valuenow={score}>
                    <div className={`h-full rounded-full ${strong ? 'bg-[#829367]' : 'bg-[#c77740]'}`} style={{ width: `${score}%` }} />
                    <span className='absolute bottom-[-3px] top-[-3px] w-[2px] bg-[#746b5f]' style={{ left: `${expected}%` }} aria-hidden='true' />
                  </div>
                  <span className='text-right text-[12px] font-semibold text-[#51483c]'>{score}%</span>
                </div>
              ))}
            </div>
            <div className='mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-[11px] text-[#847864]'>
              <span className='flex items-center gap-2'><span className='h-2.5 w-2.5 rounded-full bg-[#c77740]' /> Your level</span>
              <span className='flex items-center gap-2'><span className='h-3 w-[2px] bg-[#746b5f]' /> Role expectation</span>
            </div>
          </section>

          <section className='rounded-[26px] border border-[#eadbc1] bg-[#efe2c9] p-6 sm:p-7' aria-labelledby='evidence-heading'>
            <h2 id='evidence-heading' className='mb-4 text-[12px] font-bold uppercase tracking-[1.2px] text-[#c18454]'>
              Evidence pulled from your resume
            </h2>
            <div className='overflow-x-auto'>
              <table className='w-full min-w-[560px] border-collapse text-left'>
                <thead>
                  <tr className='border-b border-[#dfd0b6] text-[11px] font-bold uppercase tracking-[0.8px] text-[#857966]'>
                    <th className='pb-3 pr-4'>Skill</th>
                    <th className='pb-3 pr-4'>Where it showed up</th>
                    <th className='pb-3'>Signal</th>
                  </tr>
                </thead>
                <tbody>
                  {evidence.map(({ skill, proof, signal, tone }) => (
                    <tr key={skill} className='border-b border-[#e5d7bf] last:border-b-0'>
                      <td className='py-3 pr-4 text-[13px] font-medium text-[#51483c]'>{skill}</td>
                      <td className='py-3 pr-4 text-[13px] text-[#796e5e]'>{proof}</td>
                      <td className='py-3'>
                        <span className={`inline-flex whitespace-nowrap rounded-full px-3 py-1 text-[11px] font-semibold ${tone}`}>{signal}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </div>
    </section>
  )
}

export default GapAnalysisPage
