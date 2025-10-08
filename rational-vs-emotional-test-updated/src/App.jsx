import React, { useMemo, useState } from 'react'
import { motion } from 'framer-motion'

const QUESTIONS = [
  { id: 1,  title: '遇到复杂问题时，你更倾向于：', A: '分析原因、列出方案、比较利弊。', B: '先凭感觉或直觉判断，再看情况调整。' },
  { id: 2,  title: '你更信任哪种判断？',           A: '数据和逻辑推理。',              B: '直觉、氛围、心里的感觉。' },
  { id: 3,  title: '当你生气或难过时，你通常：',     A: '试图冷静分析原因并理性解决。',  B: '需要表达情绪或找人倾诉才能好转。' },
  { id: 4,  title: '别人情绪低落时，你会：',         A: '提出实际建议或解决办法。',      B: '先共情、安慰，对方好转后再谈问题。' },
  { id: 5,  title: '购物时你更常：',                 A: '比较参数、价格、评价后再决定。',B: '看感觉或一见钟情就买下。' },
  { id: 6,  title: '面对两种选项（一个稳定，一个冒险），你通常：', A: '选择稳定、安全的那个。', B: '选择更有激情或可能性更大的那个。' },
  { id: 7,  title: '在选择工作或方向时，你更看重：', A: '实际利益、成长与逻辑规划。',    B: '兴趣、热情、意义与心情。' },
  { id: 8,  title: '当团队讨论激烈时，你通常：',     A: '尝试理性调和、分析双方逻辑。',  B: '关注气氛、关系是否和谐。' },
  { id: 9,  title: '看电影时，你更容易：',           A: '注意情节逻辑、细节是否合理。',  B: '沉浸情感、容易被感动或流泪。' },
  { id: 10, title: '遇到突发事件（例如航班延误）时：',A: '迅速查方案、改签、找解决途径。',B: '先情绪反应强烈，再慢慢平复。' },
]

function bucketByRationalScore(score) {
  if (score >= 7) return '理性主导型'
  if (score >= 4) return '平衡型'
  return '感性主导型'
}

function describe(bucket) {
  if (bucket === '理性主导型') return '强逻辑、重事实、风险控制好，擅长规划与决策。建议在涉及人际与创意时，刻意留白，加入感受面。'
  if (bucket === '平衡型') return '能在理性与感性间切换，情境适配强。建议在关键决策时明确标准，避免摇摆耗时。'
  return '共情力强、体验导向、创造性高。建议在高风险决定前补充数据与预案，提高稳健度。'
}

function pct(n, d) {
  if (!d) return 0
  return Math.round((n / d) * 100)
}

export default function App() {
  const [started, setStarted] = useState(false)
  const [answers, setAnswers] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const answeredCount = useMemo(() => Object.values(answers).filter(Boolean).length, [answers])
  const rationalScore = useMemo(() => Object.entries(answers).reduce((acc, [id, v]) => acc + (v === 'A' ? 1 : 0), 0), [answers])
  const emotionalScore = QUESTIONS.length - rationalScore

  const rationalPct = pct(rationalScore, QUESTIONS.length)
  const emotionalPct = pct(emotionalScore, QUESTIONS.length)
  const bucket = bucketByRationalScore(rationalScore)

  const allAnswered = answeredCount === QUESTIONS.length

  function choose(id, v) {
    setAnswers(prev => ({ ...prev, [id]: v }))
  }

  function submit() { setSubmitted(true) }
  function resetAll() { setAnswers({}); setSubmitted(false); setStarted(false) }

  function share() {
    const text = `【理性 vs 感性测评】\n结果：${bucket}\n理性 ${rationalPct}%｜感性 ${emotionalPct}%\n（10 题版）`
    if (navigator.share) {
      navigator.share({ title: '理性 vs 感性测评结果', text })
    } else {
      navigator.clipboard.writeText(text)
      alert('结果已复制到剪贴板，可以直接粘贴到聊天或朋友圈。')
    }
  }

  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-slate-50 to-white flex items-start justify-center py-8 px-4">
      <div className="w-full max-w-3xl">
        <motion.div initial={{opacity:0, y:8}} animate={{opacity:1, y:0}} transition={{duration:0.25}}>
          <div className="rounded-2xl shadow-md bg-white border border-slate-200">
            <div className="p-6 space-y-2 border-b">
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">🧭 理性 vs 感性 测试（10题）</h1>
              <p className="text-sm text-slate-600">A=理性分，B=感性分。完成后将自动给出比例与类型。</p>
            </div>

            <div className="p-6 space-y-6">
              {!started ? (
                <div className="space-y-6">
                  <div className="rounded-xl p-4 bg-slate-50 border border-slate-200">
                    <div className="font-semibold">使用说明</div>
                    <div className="text-sm text-slate-600 mt-1">
                      本测评聚焦四个维度：思维方式、情绪处理、决策风格、价值取向。平均用时约 2–3 分钟。
                    </div>
                  </div>
                  <button onClick={() => setStarted(true)} className="rounded-2xl px-6 py-3 bg-slate-900 text-white hover:bg-slate-800">开始测试</button>
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm text-slate-600">
                      <span>进度：{answeredCount}/{QUESTIONS.length}</span>
                      <span>理性分：{rationalScore}｜感性分：{emotionalScore}</span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-slate-200 overflow-hidden">
                      <div className="h-full bg-slate-900 transition-all" style={{width: `${(answeredCount/QUESTIONS.length)*100}%`}}/>
                    </div>
                  </div>

                  <div className="grid gap-4">
                    {QUESTIONS.map((q, i) => (
                      <motion.div key={q.id} initial={{opacity:0, y:8}} animate={{opacity:1, y:0}} transition={{duration:0.2, delay:i*0.02}}>
                        <div className="rounded-xl border border-slate-200">
                          <div className="p-4 border-b">
                            <div className="text-base sm:text-lg font-semibold">{q.id}. {q.title}</div>
                          </div>
                          <div className="p-4 space-y-3">
                            <label className={`flex items-start gap-3 p-3 rounded-xl border cursor-pointer ${answers[q.id]==='A' ? 'border-slate-900' : 'border-slate-200 hover:border-slate-300'}`}>
                              <input type="radio" name={`q${q.id}`} value="A" className="mt-1" checked={answers[q.id]==='A'} onChange={() => choose(q.id, 'A')} />
                              <div>
                                <div className="font-medium">A</div>
                                <div className="text-sm text-slate-600">{q.A}</div>
                              </div>
                            </label>
                            <label className={`flex items-start gap-3 p-3 rounded-xl border cursor-pointer ${answers[q.id]==='B' ? 'border-slate-900' : 'border-slate-200 hover:border-slate-300'}`}>
                              <input type="radio" name={`q${q.id}`} value="B" className="mt-1" checked={answers[q.id]==='B'} onChange={() => choose(q.id, 'B')} />
                              <div>
                                <div className="font-medium">B</div>
                                <div className="text-sm text-slate-600">{q.B}</div>
                              </div>
                            </label>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  <div className="flex items-center gap-3 pt-2">
                    <button onClick={submit} className="rounded-2xl px-6 py-2 bg-slate-900 text-white hover:bg-slate-800">提交</button>
                    <button onClick={resetAll} className="rounded-2xl px-4 py-2 border border-slate-300 hover:bg-slate-50">重做</button>
                  </div>

                  {submitted && !allAnswered && (
                    <div className="rounded-xl p-4 bg-red-50 border border-red-200 text-sm">还差一点点，请完成所有题目后再提交。</div>
                  )}

                  {allAnswered && (
                    <motion.div initial={{opacity:0, y:8}} animate={{opacity:1, y:0}} transition={{duration:0.25}}>
                      <div className="rounded-xl border border-slate-200 mt-2">
                        <div className="p-4 border-b">
                          <div className="text-xl font-semibold">测评结果</div>
                        </div>
                        <div className="p-4 space-y-4">
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="p-4 rounded-2xl border">
                              <div className="text-sm text-slate-600 mb-1">理性</div>
                              <div className="text-3xl font-bold">{rationalPct}%</div>
                              <div className="h-2 w-full rounded-full bg-slate-200 overflow-hidden mt-2">
                                <div className="h-full bg-slate-900" style={{width: `${rationalPct}%`}}></div>
                              </div>
                            </div>
                            <div className="p-4 rounded-2xl border">
                              <div className="text-sm text-slate-600 mb-1">感性</div>
                              <div className="text-3xl font-bold">{emotionalPct}%</div>
                              <div className="h-2 w-full rounded-full bg-slate-200 overflow-hidden mt-2">
                                <div className="h-full bg-slate-900" style={{width: `${emotionalPct}%`}}></div>
                              </div>
                            </div>
                          </div>

                          <div className="p-4 rounded-2xl bg-slate-50 border">
                            <div className="text-sm text-slate-600">类型</div>
                            <div className="text-xl font-semibold mt-1">{bucket}</div>
                            <p className="text-sm text-slate-600 mt-2 leading-relaxed">{describe(bucket)}</p>
                            <div className="text-xs text-slate-500 mt-2">计分规则：A=理性分1分；B=感性分1分。</div>
                          </div>

                          <div className="flex items-center gap-3">
                            <button onClick={share} className="rounded-2xl px-4 py-2 bg-slate-900 text-white hover:bg-slate-800">分享结果</button>
                            <button onClick={resetAll} className="rounded-2xl px-4 py-2 border border-slate-300 hover:bg-slate-50">重新测一次</button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </div>
              )}
            </div>
          </div>
        </motion.div>

        <div className="mt-6 text-center text-xs text-slate-500">
          © 测评仅供个人风格参考，非临床诊断工具。
        </div>
      </div>
    </div>
  )
}
